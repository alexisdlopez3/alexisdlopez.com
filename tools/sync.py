#!/usr/bin/env python3
"""Hourly sync for alexisdlopez.com's Music page.

1. Reads Alexis's "500 Greatest Albums" Google Sheet (public CSV) -> data/music.json
2. Reads her Spotify recently-played history -> data/listening.json
   (album progress, what's spinning now, and albums she just finished)

Standard library only. Spotify needs three repo secrets:
SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN.
"""
import base64, csv, io, json, math, os, re, sys, time, unicodedata, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timezone, timedelta

SHEET = "https://docs.google.com/spreadsheets/d/1a3eD1fLiIHpd5ylevvQH1sj1KssHyfEC44rxIuIOe-8/gviz/tq?tqx=out:csv"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
FINISH_SHARE = 0.8          # share of an album's tracks that counts as "listened"
SESSION_GAP = timedelta(days=14)   # plays further apart than this start a fresh listen

def now_iso():
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

def load(name, default):
    try:
        with open(os.path.join(DATA, name)) as f:
            return json.load(f)
    except (OSError, ValueError):
        return default

def save(name, obj):
    """Write only if the content (ignoring the 'updated' stamp) changed."""
    path = os.path.join(DATA, name)
    old = load(name, None)
    strip = lambda o: {k: v for k, v in (o or {}).items() if k != "updated"}
    if old is not None and strip(old) == strip(obj):
        return False
    obj["updated"] = now_iso()
    with open(path, "w") as f:
        json.dump(obj, f, indent=1, ensure_ascii=False, sort_keys=True)
        f.write("\n")
    return True

def get(url, headers=None, data=None):
    req = urllib.request.Request(url, data=data, headers=headers or {})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8")

# ---------- 1. Sheet -> music.json
def col(row, prefix):
    for k, v in row.items():
        if k and k.strip().lower().startswith(prefix):
            return (v or "").strip()
    return ""

def yes(v):
    return v.lower() in ("yes", "y", "true", "x")

def sync_sheet():
    rows = csv.DictReader(io.StringIO(get(SHEET)))
    albums = {}
    for row in rows:
        try:
            rank = int(col(row, "rank"))
        except ValueError:
            continue
        d = {}
        verdict = col(row, "final verdict")
        stars = verdict.count("★")
        if stars:
            d["stars"] = stars
        heard = col(row, "listened to full album")
        if heard.lower() in ("yes", "some"):
            d["heard"] = heard.capitalize()
        if yes(col(row, "heavy rotation")):
            d["heavy"] = True
        for key, prefix in (("kids", "for the kids"), ("run", "for running")):
            v = col(row, prefix)
            if v and v.lower() not in ("no", "n", "false"):
                if yes(v):  # a plain "Yes" gets the site's usual label
                    v = "Kid approved" if key == "kids" else "Running"
                d[key] = v
        for key, prefix in (("review", "overall vibe"), ("fav", "top favorite"), ("kid", "kid pass")):
            v = col(row, prefix)
            if v and v.lower() not in ("none", "n/a", "na", "-"):
                d[key] = v
        if d:
            albums[str(rank)] = d
    if len(albums) == 0:
        print("sheet: no rows parsed, leaving music.json alone")
        return False
    changed = save("music.json", {"source": "Google Sheet", "albums": albums})
    print(f"sheet: {len(albums)} albums with data, changed={changed}")
    return changed

# ---------- 2. Spotify -> listening.json
def norm(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"\s*[\(\[].*?[\)\]]", "", s)                   # (Remastered 2011), [Deluxe]
    s = re.sub(r"\s+-\s+.*$", "", s)                           # - 2015 Remaster
    s = s.replace("&", "and")
    s = re.sub(r"[^a-z0-9 ]", "", s)
    s = re.sub(r"^the ", "", s).strip()
    return re.sub(r"\s+", " ", s)

def build_index():
    albums = load("albums.json", [])
    return [(a[0], norm(a[1]), norm(a[2])) for a in albums]  # rank, artist, album

def match_rank(index, artist, album):
    na, nb = norm(artist), norm(album)
    for rank, ia, ib in index:
        if not ib or not nb:
            continue
        same_album = ib == nb or (len(ib) > 4 and (nb.startswith(ib) or ib.startswith(nb)))
        same_artist = ia == na or ia in na or na in ia or ia.split(" ")[0] == na.split(" ")[0]
        if same_album and same_artist:
            return rank
    return None

def spotify_token():
    cid, sec, ref = (os.environ.get(k, "").strip() for k in ("SPOTIFY_CLIENT_ID", "SPOTIFY_CLIENT_SECRET", "SPOTIFY_REFRESH_TOKEN"))
    if not (cid and sec and ref):
        return None
    auth = base64.b64encode(f"{cid}:{sec}".encode()).decode()
    body = urllib.parse.urlencode({"grant_type": "refresh_token", "refresh_token": ref}).encode()
    tok = json.loads(get("https://accounts.spotify.com/api/token",
                         {"Authorization": "Basic " + auth, "Content-Type": "application/x-www-form-urlencoded"}, body))
    return tok["access_token"]

def parse_t(s):
    return datetime.strptime(s[:19], "%Y-%m-%dT%H:%M:%S").replace(tzinfo=timezone.utc)

def sync_spotify():
    token = spotify_token()
    if not token:
        print("spotify: secrets not set yet, skipping")
        return False
    st = load("listening.json", {"albums": {}, "finished": [], "cursor": 0})
    st.setdefault("albums", {}); st.setdefault("finished", []); st.setdefault("cursor", 0)
    url = "https://api.spotify.com/v1/me/player/recently-played?limit=50"
    if st["cursor"]:
        url += f"&after={st['cursor']}"
    items = json.loads(get(url, {"Authorization": "Bearer " + token})).get("items", [])
    items.sort(key=lambda i: i["played_at"])
    index = build_index()
    for it in items:
        tr, t = it["track"], it["played_at"]
        al = tr.get("album") or {}
        aid = al.get("id")
        if not aid:
            continue
        rec = st["albums"].get(aid)
        if rec and parse_t(t) - parse_t(rec["last_played"]) > SESSION_GAP:
            rec = None  # a fresh listen
        if rec is None:
            artist = (al.get("artists") or tr.get("artists") or [{}])[0].get("name", "")
            rec = {"album": al.get("name", ""), "artist": artist, "total": al.get("total_tracks") or 0,
                   "rank": match_rank(index, artist, al.get("name", "")), "played": [], "first_played": t, "finished": None}
            st["albums"][aid] = rec
        if al.get("images") and not rec.get("img"):
            rec["img"] = pick_image(al["images"], 300)
        if tr["id"] not in rec["played"]:
            rec["played"].append(tr["id"])
        rec["last_played"] = t
        need = max(1, math.ceil(FINISH_SHARE * (rec["total"] or 1)))
        if not rec["finished"] and len(rec["played"]) >= need:
            rec["finished"] = t
            st["finished"].append({"album_id": aid, "album": rec["album"], "artist": rec["artist"],
                                   "rank": rec["rank"], "finished_at": t, "seen_at": now_iso()})
        st["cursor"] = max(st["cursor"], int(parse_t(t).timestamp() * 1000) + 1)
    # keep the file small: drop albums untouched for 60 days, keep the last 100 finishes
    cutoff = datetime.now(timezone.utc) - timedelta(days=60)
    st["albums"] = {k: v for k, v in st["albums"].items() if parse_t(v["last_played"]) > cutoff}
    st["finished"] = st["finished"][-100:]
    if st["albums"]:
        k, v = max(st["albums"].items(), key=lambda kv: kv[1]["last_played"])
        st["now"] = {"album": v["album"], "artist": v["artist"], "rank": v["rank"], "played": len(v["played"]), "img": v.get("img", ""),
                     "total": v["total"], "last_played": v["last_played"], "finished": bool(v["finished"])}
    changed = save("listening.json", st)
    print(f"spotify: {len(items)} new plays, changed={changed}")
    return changed

# ---------- 3. Album art for the 500 -> covers.json (fills gaps each run)
def pick_image(images, want):
    imgs = sorted(images or [], key=lambda i: i.get("width") or 0)
    for i in imgs:
        if (i.get("width") or 0) >= want:
            return i["url"]
    return imgs[-1]["url"] if imgs else ""

def add_colors(cv, limit=500):
    """Average color of each cover (for record spines). Needs Pillow; skipped without it."""
    try:
        from PIL import Image
    except ImportError:
        print("covers: Pillow not installed, skipping colors"); return
    n = 0
    for k, c in cv["albums"].items():
        if c.get("color") or not c.get("sm") or n >= limit:
            continue
        try:
            req = urllib.request.Request(c["sm"])
            with urllib.request.urlopen(req, timeout=20) as r:
                im = Image.open(io.BytesIO(r.read())).convert("RGB").resize((24, 24))
            px = list(im.getdata())
            # favour the spine-side edge and overall mood: mean of all pixels, then of the left column
            avg = [sum(p[i] for p in px) // len(px) for i in range(3)]
            left = [p for j, p in enumerate(px) if j % 24 < 3]
            edge = [sum(p[i] for p in left) // len(left) for i in range(3)]
            c["color"] = "#%02x%02x%02x" % tuple(avg)
            c["edge"] = "#%02x%02x%02x" % tuple(edge)
            n += 1
        except Exception:
            continue
    print(f"covers: colored {n}")

def sync_covers(limit=500):
    token = spotify_token()
    if not token:
        print("covers: secrets not set yet, skipping")
        return False
    cv = load("covers.json", {"albums": {}, "miss": []})
    cv.setdefault("albums", {}); cv.setdefault("miss", [])
    todo = [a for a in load("albums.json", []) if str(a[0]) not in cv["albums"] and a[0] not in cv["miss"]][:limit]
    found = 0
    for rank, artist, album, year in todo:
        q = f'album:"{album}" artist:"{artist}"'
        url = "https://api.spotify.com/v1/search?" + urllib.parse.urlencode({"q": q, "type": "album", "limit": 5})
        try:
            items = json.loads(get(url, {"Authorization": "Bearer " + token}))["albums"]["items"]
        except urllib.error.HTTPError as e:
            if e.code == 429:
                print("covers: rate limited, will continue next run"); break
            items = []
        if not items:  # looser search
            url = "https://api.spotify.com/v1/search?" + urllib.parse.urlencode({"q": f"{album} {artist}", "type": "album", "limit": 5})
            try:
                items = json.loads(get(url, {"Authorization": "Bearer " + token}))["albums"]["items"]
            except urllib.error.HTTPError:
                items = []
        best = None
        for it in items:
            if norm(it.get("name", "")) == norm(album) or norm(it.get("name", "")).startswith(norm(album)):
                best = it; break
        best = best or (items[0] if items else None)
        if best and best.get("images"):
            cv["albums"][str(rank)] = {"img": pick_image(best["images"], 600), "sm": pick_image(best["images"], 280),
                                        "url": (best.get("external_urls") or {}).get("spotify", "")}
            found += 1
        else:
            cv["miss"].append(rank)
        time.sleep(0.08)
    add_colors(cv)
    changed = save("covers.json", cv)
    print(f"covers: looked up {len(todo)}, found {found}, total {len(cv['albums'])}, changed={changed}")
    return changed

# ---------- 4. Strava -> running.json (training log; no maps, no start times, no locations; token is rotated and re-encrypted by the workflow)
STRAVA_TOKEN_FILE = os.environ.get("STRAVA_TOKEN_FILE", "/tmp/strava_token")
RUN_TYPES = {"Run", "TrailRun", "VirtualRun"}
STRENGTH_TYPES = {"WeightTraining", "Crossfit", "Workout"}

def build_running(acts, today=None):
    """acts: list of dicts with date (YYYY-MM-DD local), type, meters, secs, elev_m, name."""
    from datetime import date
    today = today or datetime.now(timezone(timedelta(hours=-7))).date()
    d = lambda s: date.fromisoformat(s)
    yr = [a for a in acts if (today - d(a["date"])).days < 365]
    runs = [a for a in yr if a["type"] in RUN_TYPES]
    mi = lambda m: round(m / 1609.344, 2)
    longest = max(runs, key=lambda a: a["meters"], default=None)
    monday = today - timedelta(days=today.weekday())
    weeks = []
    for w in range(15, -1, -1):
        start = monday - timedelta(weeks=w); end = start + timedelta(days=7)
        wr = [a for a in acts if a["type"] in RUN_TYPES and start <= d(a["date"]) < end]
        ws = [a for a in acts if a["type"] in STRENGTH_TYPES and start <= d(a["date"]) < end]
        weeks.append({"start": start.isoformat(), "miles": round(sum(mi(a["meters"]) for a in wr), 1), "runs": len(wr), "strength": len(ws)})
    recent = []
    for a in sorted([a for a in acts if a["type"] in RUN_TYPES], key=lambda a: a["date"], reverse=True)[:6]:
        m = mi(a["meters"]); pace = round(a["secs"] / m) if m else 0
        recent.append({"date": a["date"], "name": a["name"], "type": a["type"], "miles": round(m, 2), "pace": pace})
    return {
        "source": "Strava",
        "totals": {"miles": round(sum(mi(a["meters"]) for a in runs)), "runs": len(runs),
                   "hours": round(sum(a["secs"] for a in runs) / 3600), "strength": sum(1 for a in yr if a["type"] in STRENGTH_TYPES),
                   "elev_ft": round(sum(a["elev_m"] for a in runs) * 3.28084),
                   "longest_mi": round(mi(longest["meters"]), 1) if longest else 0, "longest_name": longest["name"] if longest else ""},
        "week": weeks[-1], "weeks": weeks, "recent": recent, "since": min((a["date"] for a in acts), default="")}

def sync_strava():
    cid, sec = os.environ.get("STRAVA_CLIENT_ID", "").strip(), os.environ.get("STRAVA_CLIENT_SECRET", "").strip()
    if not (cid and sec and os.path.exists(STRAVA_TOKEN_FILE)):
        print("strava: not connected yet, skipping"); return False
    ref = open(STRAVA_TOKEN_FILE).read().strip()
    body = urllib.parse.urlencode({"client_id": cid, "client_secret": sec, "grant_type": "refresh_token", "refresh_token": ref}).encode()
    tok = json.loads(get("https://www.strava.com/oauth/token", {"Content-Type": "application/x-www-form-urlencoded"}, body))
    if tok.get("refresh_token") and tok["refresh_token"] != ref:
        open(STRAVA_TOKEN_FILE, "w").write(tok["refresh_token"])  # Strava rotates tokens; the workflow re-encrypts this
    after = int((datetime.now(timezone.utc) - timedelta(days=380)).timestamp())
    acts, page = [], 1
    while page < 10:
        url = f"https://www.strava.com/api/v3/athlete/activities?after={after}&per_page=200&page={page}"
        batch = json.loads(get(url, {"Authorization": "Bearer " + tok["access_token"]}))
        if not batch: break
        for a in batch:
            acts.append({"date": a["start_date_local"][:10], "type": a.get("sport_type") or a.get("type"), "meters": a.get("distance", 0),
                         "secs": a.get("moving_time", 0), "elev_m": a.get("total_elevation_gain", 0), "name": a.get("name", "")})
        page += 1
    changed = save("running.json", build_running(acts))
    print(f"strava: {len(acts)} activities, changed={changed}")
    return changed

if __name__ == "__main__":
    os.makedirs(DATA, exist_ok=True)
    ok = True
    for step in (sync_sheet, sync_spotify, sync_covers, sync_strava):
        try:
            step()
        except Exception as e:  # one failing source shouldn't block the other
            ok = False
            print(f"{step.__name__} failed: {type(e).__name__}: {e}", file=sys.stderr)
    sys.exit(0 if ok else 1)
