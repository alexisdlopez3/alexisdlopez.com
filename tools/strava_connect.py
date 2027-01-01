#!/usr/bin/env python3
"""Exchange a one-time Strava authorization code for a refresh token (run by the Strava connect workflow)."""
import json, os, sys, urllib.parse, urllib.request
code = os.environ["STRAVA_CODE"].strip()
body = urllib.parse.urlencode({"client_id": os.environ["STRAVA_CLIENT_ID"], "client_secret": os.environ["STRAVA_CLIENT_SECRET"],
                               "code": code, "grant_type": "authorization_code"}).encode()
try:
    with urllib.request.urlopen(urllib.request.Request("https://www.strava.com/oauth/token", data=body), timeout=30) as r:
        tok = json.loads(r.read())
except urllib.error.HTTPError as e:
    sys.exit(f"Strava refused the code ({e.code}). Codes work once and expire quickly: connect again and run this within a few minutes.")
scope = os.environ.get("STRAVA_SCOPE", "")
open(os.environ.get("STRAVA_TOKEN_FILE", "/tmp/strava_token"), "w").write(tok["refresh_token"])
print("Connected Strava athlete", tok.get("athlete", {}).get("id"), "scope", scope)
