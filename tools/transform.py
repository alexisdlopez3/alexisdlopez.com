"""Turn the single-file artifact into a real static site in the Race Day design."""
import re, pathlib
src = pathlib.Path('src/live.html').read_text()
out = pathlib.Path('dist'); (out/'assets').mkdir(parents=True, exist_ok=True)

# ---- split CSS / body / JS
css_main = re.search(r'<style>\n/\* Layout: a LEGO.*?</style>', src, re.S).group(0)
css_main = css_main[len('<style>\n'):-len('</style>')]
# drop every dark-mode rule: the site is always light
def strip_dark(css):
    out=[];i=0
    import re as _re
    while True:
        m=_re.search(r'@media\s*\(prefers-color-scheme:\s*dark\)|:root\[data-theme="dark"\][^{]*\{', css[i:])
        if not m: out.append(css[i:]); break
        st=i+m.start(); out.append(css[i:st])
        j=css.index('{',st); depth=0; k=j
        while True:
            if css[k]=='{': depth+=1
            elif css[k]=='}':
                depth-=1
                if depth==0: break
            k+=1
        i=k+1
    return ''.join(out)
css_main = strip_dark(css_main)
assert 'prefers-color-scheme: dark' not in css_main and 'data-theme="dark"' not in css_main
body = src[src.index('<div class="wrap">'):src.index('<script>')]
js = src[src.index('<script>')+len('<script>'):src.rindex('</script>')]

def sub1(pat, rep, s, flags=re.S, count=1):
    new, n = re.subn(pat, rep, s, count=count, flags=flags)
    assert n, f'pattern not found: {pat[:60]}'
    return new

# ---- header
body = sub1(r'<header class="bar">.*?</header>', '''<header class="bar bleed">
  <div class="barin">
    <a class="mark" href="#home">Alexis Lopez</a>
    <nav aria-label="Pages">
      <a href="#work">Work</a>
      <a href="#running">Running</a>
      <a href="#lego">LEGO</a>
      <a href="#music">Music</a>
    </nav>
  </div>
</header>''', body)

# ---- home
HOME = '''<section class="page active" id="home" data-accent="red" aria-label="Home">
  <div class="rd-hero bleed">
    <div class="rd-collage" role="img" aria-label="A collage of 40 race photos: road races, trail ultras, finish lines, medals, and runDisney weekends"><img src="assets/img/races/r01.jpg" alt=""><img src="assets/img/races/r02.jpg" alt=""><img src="assets/img/races/r03.jpg" alt=""><img src="assets/img/races/r04.jpg" alt=""><img src="assets/img/races/r05.jpg" alt=""><img src="assets/img/races/r06.jpg" alt=""><img src="assets/img/races/r07.jpg" alt=""><img src="assets/img/races/r08.jpg" alt=""><img src="assets/img/races/r09.jpg" alt=""><img src="assets/img/races/r10.jpg" alt=""><img src="assets/img/races/r11.jpg" alt=""><img src="assets/img/races/r12.jpg" alt=""><img src="assets/img/races/r13.jpg" alt=""><img src="assets/img/races/r14.jpg" alt=""><img src="assets/img/races/r15.jpg" alt=""><img src="assets/img/races/r16.jpg" alt=""><img src="assets/img/races/r17.jpg" alt=""><img src="assets/img/races/r18.jpg" alt=""><img src="assets/img/races/r19.jpg" alt=""><img src="assets/img/races/r20.jpg" alt=""><img src="assets/img/races/r21.jpg" alt="" loading="lazy"><img src="assets/img/races/r22.jpg" alt="" loading="lazy"><img src="assets/img/races/r23.jpg" alt="" loading="lazy"><img src="assets/img/races/r24.jpg" alt="" loading="lazy"><img src="assets/img/races/r25.jpg" alt="" loading="lazy"><img src="assets/img/races/r26.jpg" alt="" loading="lazy"><img src="assets/img/races/r27.jpg" alt="" loading="lazy"><img src="assets/img/races/r28.jpg" alt="" loading="lazy"><img src="assets/img/races/r29.jpg" alt="" loading="lazy"><img src="assets/img/races/r30.jpg" alt="" loading="lazy"><img src="assets/img/races/r31.jpg" alt="" loading="lazy"><img src="assets/img/races/r32.jpg" alt="" loading="lazy"><img src="assets/img/races/r33.jpg" alt="" loading="lazy"><img src="assets/img/races/r34.jpg" alt="" loading="lazy"><img src="assets/img/races/r35.jpg" alt="" loading="lazy"><img src="assets/img/races/r36.jpg" alt="" loading="lazy"><img src="assets/img/races/r37.jpg" alt="" loading="lazy"><img src="assets/img/races/r38.jpg" alt="" loading="lazy"><img src="assets/img/races/r39.jpg" alt="" loading="lazy"><img src="assets/img/races/r40.jpg" alt="" loading="lazy"></div><script>(function(){var t=document.querySelectorAll(".rd-collage img"),n=Math.max(4,Math.round(t.length/8)),i=0,seen={};while(i<n){var k=Math.floor(Math.random()*t.length);if(!seen[k]){seen[k]=1;t[k].classList.add("color");i++}}})();</script>
    <div class="rd-hero-in">
      <h1 class="cond">Better every<br>single year</h1>
      <p>People leader. Ultra finisher. Builder of very large LEGO ships. Same mindset everywhere: show up, get a little better, repeat.</p>
      <div class="pills"><a class="pill light" href="#work">See the work</a><a class="pill light" href="#running">See the races</a></div>
    </div>
  </div>

  <section class="rd-stats" aria-labelledby="stats-title">
    <h2 id="stats-title">By the numbers</h2>
    <div class="rd-grid4">
      <a href="#work"><div class="rd-num cond">11</div><b>Work</b><span>Years building the People team at Qualtrics</span></a>
      <a href="#running"><div class="rd-num cond">1:32:45</div><b>Running</b><span>Half marathon PR, 7:05 per mile</span></a>
      <a href="#lego"><div class="rd-num cond">73</div><b>LEGO</b><span>Sets built, 120,231 pieces</span></a>
      <a href="#music"><div class="rd-num cond">33</div><b>Music</b><span>Of the 500 greatest albums reviewed</span></a>
    </div>
  </section>

  <section class="rd-tiles" aria-label="Explore">
    <a href="#running" class="rd-tile"><img src="assets/img/trail.jpg" alt="Trail running through aspens in bib 3930" loading="lazy">
      <div><span>Trail</span><b class="cond">From 5k<br>to 50k</b><em class="pill light">Race history</em></div></a>
    <a href="#lego" class="rd-tile"><img src="assets/img/lego-titanic.jpg" alt="The LEGO Titanic displayed on a radiator in a navy room" loading="lazy">
      <div><span>Off the clock</span><b class="cond">9,090 pieces<br>of Titanic</b><em class="pill light">The LEGO shelf</em></div></a>
  </section>

  <section class="rd-about" aria-labelledby="about-title">
    <div>
      <h2 id="about-title" class="cond">Regardless of the realm,<br>I strive for mastery</h2>
      <p>I joined Qualtrics in 2015 as a compensation analyst and a founding member of the People team. Today I lead People Service Delivery &amp; Insights: the operations, systems, analytics, and listening programs behind how 6,400 employees get help and how leaders make people decisions.</p>
      <p>Outside work, I started running in 2023 and haven't stopped, I build big LEGO sets, and I'm listening my way through the 500 greatest albums of all time.</p>
      <a class="pill" href="#work">Career journey</a>
    </div>
    <img src="assets/img/finish.jpg" alt="Alexis at a trail race finish arch" loading="lazy">
  </section>

  <section class="rd-band bleed" aria-label="Next race">
    <div class="rd-band-in">
      <p class="cond">Next start line:<br><span>Dopey Challenge</span></p>
      <p>5k, 10k, half, and full marathon on four straight days at Walt Disney World, January 2027.</p>
    </div>
  </section>
</section>'''
body = sub1(r'<!-- HOME -->\n<section class="page active" id="home".*?</section>\n\n<!-- WORK -->', '<!-- HOME -->\n' + HOME + '\n\n<!-- WORK -->', body)

# ---- work: remove impact list
body = sub1(r'\n  <section class="impact".*?</section>\n', '\n', body)

# ---- running: photo strip under the lede, figures stay
body = sub1(r'<div class="lanes" aria-hidden="true">.*?</div>',
    '<div class="rd-strip bleed"><img src="assets/img/trail.jpg" alt="Trail running through aspens" loading="lazy"><img src="assets/img/dopey.jpg" alt="Alexis with Dopey at Walt Disney World, holding bib 20484" loading="lazy"><img src="assets/img/finish.jpg" alt="At a trail race finish arch" loading="lazy"></div>', body)
body = body.replace('<span class="pageno">Bib 03</span>', '<span class="pageno">Est. 2023</span>')

# ---- LEGO: photo instead of studs
body = sub1(r'(<section class="page" id="lego".*?)<div class="studs" aria-hidden="true"></div>',
    r'\1<figure class="rd-photo"><img src="assets/img/lego-titanic-wide.jpg" alt="The LEGO Titanic, 9,090 pieces, in a display case on a radiator" loading="lazy"><figcaption>The Titanic: 9,090 pieces, the biggest ship on the shelf.</figcaption></figure>', body)
body = body.replace('<span class="eyebrow">Set 03 · Hobby</span><span class="pageno">4 / 5</span>', '<span class="eyebrow">LEGO · Since 1996</span><span class="pageno">73 sets</span>')
body = body.replace('<span class="pageno">2 / 5</span>', '<span class="pageno">Qualtrics · 11 years</span>')

# ---- footer
body = sub1(r'<footer>.*?</footer>', '<footer><span>© 2027 Alexis Lopez · Utah</span><span>Built with Claude · <a href="#built">How I built this</a></span></footer>', body)
assert 'studs' not in body.split('id="lego"')[1][:2000]

# ---- JS content edits (approved public numbers)
edits = [
 ('"Led the People workstream for Day 0 and Day 2: acquired employees moved onto Qualtrics systems, HR support, and benefits, with legal entity transfers in six countries."', '"Led the People workstream through a 12-month integration, from pre-close planning through close to organization integration and alignment: Qualtrics systems, HR support, benefits, and legal entity transfers in six countries."'),
 ('"Engagement 43% \\u2192 68% (2023\\u20132025)"', '"Drove a 25-point increase in engagement"'),
 ('"Engagement 43% → 68% (2023–2025)"', '"Drove a 25-point increase in engagement"'),
 ('"Women at L8+: 9% → 23% (2018–2021)"', '"Monthly reports for every leader"'),
 ('"Rolling attrition 15.6% → 12.4%"', '"Monthly to Qualtrics & SAP leaders"'),
 ('"138 promoted of 224 · within budget"', '"Every cycle within budget"'),
 ('"3 levels · OTE €35k–€46k"', '"3 new pay levels"'),
]
for a, b in edits:
    js = js.replace(a, b)
for bad in ['Day 0','43%', '9% →', '15.6%', '138 promoted', '€35k']:
    assert bad not in js, bad
# accents: one orange accent everywhere
js = sub1(r'el\.style\.setProperty\("--accent",.*?\);', 'el.style.setProperty("--accent","var(--brand)");', js)
# "now" is today's date, not a fixed month
js = sub1(r'var NOW="\d{4}-\d{2}";', 'var NOW=(function(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")})(new Date());', js)
# upcoming races: drop ones already run
js = sub1(r'var NEXT=\[\["Oct \'26","Wine & Dine 10k and Half"\],\["Nov \'26","Turkey Trot"\],', 'var NEXT=[', js)

# ---- highlights lane on the career timeline
body = body.replace('    <span class="jlab jlab-axis" aria-hidden="true"></span>',
 '    <span class="jlab" id="lab-hl">Highlights</span>\n    <div class="jlane jhl" id="jhl" role="group" aria-labelledby="lab-hl"></div>\n    <span class="jlab jlab-axis" aria-hidden="true"></span>', 1)
assert 'id="jhl"' in body
HL = r"""
  (function(){
    var lane=document.getElementById("jhl"); if(!lane) return;
    var heads=[].slice.call(document.querySelectorAll(".head[data-role]"));
    heads.forEach(function(h,idx){
      var yrs=(h.querySelector(".hy").textContent.match(/\d{4}/g)||[]);
      if(!yrs.length) return;
      var start=yrs[0]==="2015"?"2015-06":yrs[0]+"-01";
      var end=(yrs[1]||yrs[0])+"-12";
      var title=h.querySelector("h3").textContent;
      var span=document.createElement("span"); span.className="jhl-span";
      span.style.left=pct(start); span.style.width="calc("+pct(end>NOW?NOW:end)+" - "+pct(start)+")";
      span.style.top=(4+ (idx%3)*9)+"px";
      lane.appendChild(span);
      var b=document.createElement("button"); b.type="button"; b.className="jhl-dot";
      b.style.left=pct(start); b.style.top=(idx%3)*9+"px";
      b.title=title+" ("+yrs.join("–")+")"; b.setAttribute("aria-label","Highlight: "+title+", "+yrs.join(" to "));
      b.addEventListener("click",function(){pick(h.dataset.role);heads.forEach(function(x){x.classList.toggle("lit",x===h)});detail.scrollIntoView({behavior:"smooth",block:"start"})});
      b.addEventListener("mouseenter",function(){h.classList.add("lit")}); b.addEventListener("mouseleave",function(){h.classList.remove("lit")});
      lane.appendChild(b);
    });
  })();
"""
hook='document.querySelectorAll(".head[data-role]").forEach(function(h){h.addEventListener("click",function(){pick(h.dataset.role);detail.scrollIntoView({behavior:"smooth",block:"start"})})});'
assert hook in js
js = js.replace(hook, hook+HL, 1)

# ---- LEGO: official set photos from Brickset on every card
old_card = """'<article class="lcard"><div class="lbox bk-'+b+'"><span class="lnum">'"""
new_card = """'<article class="lcard"><div class="lbox bk-'+b+'"><img class="limg" src="https://images.brickset.com/sets/images/'+(String(x[0]).indexOf("-")>0?x[0]:x[0]+"-1")+'.jpg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add(\\'noimg\\');this.remove()"><span class="lnum">'"""
assert old_card in js, 'card markup not found'
js = js.replace(old_card, new_card, 1)
body = body.replace('<p class="lgcount" id="lg-count" aria-live="polite"></p>', '<p class="lgcount" id="lg-count" aria-live="polite"></p>', 1)
body = body.replace('<footer><span>© 2027 Alexis Lopez · Utah</span>', '<footer><span>© 2027 Alexis Lopez · Utah · LEGO set images via Brickset</span>', 1)

# ---- Music page: live data from data/music.json (sheet) and data/listening.json (Spotify)
m0 = js.index('  /* My listening status')
m1 = js.index('\n', js.index('document.getElementById("nb-cover").setAttribute("style",coverStyle(nx));')) + 1
block = js[m0:m1]
LIVE = r"""
  if(window.__MUSIC&&window.__MUSIC.albums){
    var D=window.__MUSIC.albums; ST={}; RATE={};
    Object.keys(D).forEach(function(k){var d=D[k],s=st(+k);
      if(d.heard)s.heard=d.heard; if(d.heavy)s.heavy=true; if(d.kids)s.kids=(d.kids==="Yes"?"Kid approved":d.kids); if(d.run)s.run=(d.run==="Yes"?"Running":d.run);
      if(d.review)s.review=d.review; if(d.fav)s.fav=d.fav; if(d.kid)s.kid=d.kid;
      if(d.stars){s.stars=d.stars;RATE[+k]=d.stars}});
  }
  (function(){var nr=Object.keys(RATE).length,nh=0;Object.keys(ST).forEach(function(k){if(ST[k].heard==="Yes"||ST[k].heard==="Some")nh++});
    var e=document.getElementById("m-rated");if(e)e.textContent=nr+" rated";
    e=document.getElementById("m-heard");if(e)e.textContent=nh+" heard before";
    var n=document.querySelectorAll(".nb-n");if(n[0])n[0].textContent=nr;
    var t=document.querySelector(".nb-track");if(t){t.setAttribute("aria-valuenow",nr);t.firstElementChild.style.width=(nr/5)+"%"}})();
"""
NOW = r"""
  (function(){var L=window.__LISTEN;if(!L||!L.now)return;var n=L.now;
    if(!n.rank||!ALB[n.rank-1])return;
    if(Date.now()-Date.parse(n.last_played)>3*864e5)return;
    document.querySelector(".nb-k").textContent=n.finished?"Just finished on Spotify":"Now spinning on Spotify";
    document.getElementById("nb-title").textContent=ALB[n.rank-1][1];
    document.getElementById("nb-artist").textContent=ALB[n.rank-1][0]+" · #"+n.rank+" · "+n.played+" of "+n.total+" tracks";
    document.getElementById("nb-cover").setAttribute("style",coverStyle(n.rank));})();
"""
anchor='  function esc(s)'
block = block.replace(anchor, LIVE + anchor, 1)
block = block + NOW
h0 = block.index('  function esc(s)'); h1 = block.index('  /* Shelf of rated albums')
helpers = block[h0:h1]; block = block[:h0] + pathlib.Path('room/room.js').read_text()  # v7: listening room replaces shelf/list/nowbar
wrapped = (helpers + '  function __music(){\n' + block + '  }\n'
  '  (function(){function j(u){return fetch(u,{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}\n'
  '    var done=false,go=function(){if(!done){done=true;__music()}};setTimeout(go,4000);\n'
  '    function live(){return new Promise(function(res){var done=false,t=setTimeout(function(){if(!done){done=true;res(null)}},2200);window.__sheetCB=function(d){if(done)return;done=true;clearTimeout(t);try{res(parseSheet(d))}catch(e){res(null)}};var s=document.createElement("script");s.src="https://docs.google.com/spreadsheets/d/1a3eD1fLiIHpd5ylevvQH1sj1KssHyfEC44rxIuIOe-8/gviz/tq?headers=1&sheet="+encodeURIComponent("Rolling Stones 500 Albums Master Tracker")+"&tqx=responseHandler:__sheetCB&t="+Date.now();s.onerror=function(){if(!done){done=true;clearTimeout(t);res(null)}};document.head.appendChild(s)})}\n'
  '    function parseSheet(d){var cols=d.table.cols.map(function(c){return (c.label||"").trim().toLowerCase()});function ix(p,f){for(var i=0;i<cols.length;i++)if(cols[i].indexOf(p)===0)return i;return f}\n'
  '      var I={rank:ix("rank",0),heavy:ix("heavy",6),kids:ix("for the kids",7),run:ix("for running",8),heard:ix("listened",9),review:ix("overall vibe",10),fav:ix("top favorite",11),kid:ix("kid pass",12),verdict:ix("final verdict",13)};\n'
  '      function val(r,i){var c=r.c[i];return c&&c.v!=null?String(c.f!=null&&typeof c.v!=="string"?c.v:c.v).trim():""}function yes(v){return /^(yes|y|true|x)$/i.test(v)}function no(v){return !v||/^(no|n|false|none|n\\/a|na|-)$/i.test(v)}\n'
  '      var out={};d.table.rows.forEach(function(r){var rank=parseInt(val(r,I.rank),10);if(!rank)return;var o={},v;\n'
  '        v=val(r,I.verdict);var n=(v.match(/\u2605/g)||[]).length;if(n)o.stars=n;\n'
  '        v=val(r,I.heard);if(/^(yes|some)$/i.test(v))o.heard=v.charAt(0).toUpperCase()+v.slice(1).toLowerCase();\n'
  '        if(yes(val(r,I.heavy)))o.heavy=true;\n'
  '        v=val(r,I.kids);if(!no(v))o.kids=yes(v)?"Kid approved":v;v=val(r,I.run);if(!no(v))o.run=yes(v)?"Running":v;\n'
  '        v=val(r,I.review);if(!no(v))o.review=v;v=val(r,I.fav);if(!no(v))o.fav=v;v=val(r,I.kid);if(!no(v))o.kid=v;\n'
  '        if(Object.keys(o).length)out[rank]=o});return Object.keys(out).length?{albums:out,source:"live"}:null}\n'
  '    Promise.all([j("data/music.json"),j("data/listening.json"),j("data/covers.json"),live()]).then(function(v){var sv=v[0],lv=v[3];function ns(m){return m&&m.albums?Object.keys(m.albums).filter(function(k){return m.albums[k].stars}).length:0}window.__MUSIC=(lv&&ns(lv)>=ns(sv))?lv:(sv||lv);window.__LISTEN=v[1];window.__COVERS=v[2];go()})})();\n')
js = js[:m0] + wrapped + js[m1:]

pathlib.Path(out/'assets/site.js').write_text(js.strip() + '\n')

RACE = pathlib.Path('raceday.css').read_text() + '\n' + pathlib.Path('room/room.css').read_text()
pathlib.Path(out/'assets/site.css').write_text(css_main.strip() + '\n\n' + RACE)

HEAD = '''<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Alexis Lopez · People leader, runner, builder</title>
<meta name="description" content="Alexis Lopez: Global Head of People Service Delivery & Insights at Qualtrics, ultramarathon finisher, LEGO builder, and album reviewer.">
<meta property="og:title" content="Alexis Lopez · Better every single year">
<meta property="og:description" content="People leader. Ultra finisher. Builder of very large LEGO ships.">
<meta property="og:image" content="assets/img/share.jpg">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFFFFF">\n<meta name="color-scheme" content="light only">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23111'/%3E%3Ctext x='32' y='44' font-family='Arial Narrow,Arial' font-weight='900' font-size='34' fill='%23FF5A1F' text-anchor='middle'%3EAL%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap">
<link rel="stylesheet" href="assets/site.css">
</head>
<body>
'''
_a = body.index('<section class="page" id="music"'); _b = body.index('</main>', _a)
body = body[:_a] + pathlib.Path('room/room.html').read_text() + body[_b:]
_m = body.index('</main>')
body = body[:_m] + pathlib.Path('built/built.html').read_text() + body[_m:]
js = js.replace('var pages=["home","work","running","lego","music"];','var pages=["home","work","running","lego","music","built"];',1)
pathlib.Path(out/'assets/site.js').write_text(js.strip() + '\n')
_r = body.index('<figure class="chart" aria-labelledby="same-title">')
body = body[:_r] + pathlib.Path('running/tl.html').read_text() + '\n  ' + body[_r:]
js = js.rstrip()
js = js[:js.rfind('})();')] + pathlib.Path('running/tl.js').read_text() + '})();\n'
pathlib.Path(out/'assets/site.js').write_text(js)
# ---- v18: AI highlights on Home and Work
_home_anchor = '<section class="rd-tiles"'
body = body.replace(_home_anchor, pathlib.Path('ai/homeband.html').read_text() + '\n' + _home_anchor, 1)
body = body.replace('People leader. Ultra finisher. Builder of very large LEGO ships.', 'People leader who builds with AI. Ultra finisher. Builder of very large LEGO sets.', 1)
_heads = '<div class="heads">'
body = body.replace(_heads, _heads + '\n' + pathlib.Path('ai/aihead.html').read_text(), 1)
def _tag(title, tags):
    global body
    key = '<h3>' + title + '</h3>'
    assert key in body, title
    body = body.replace(key, '<span class="htags">' + ''.join('<i>'+x+'</i>' for x in tags) + '</span>' + key, 1)
_tag('One front door for employee questions', ['AI', 'Systems'])
_tag('From attrition reports to workforce insight', ['Data'])
_tag('Moving people data to a new home', ['Systems'])
_tag('Leading the people side of a $6.75 billion acquisition', ['Systems'])
_j = body.index('<div class="journey"')
body = body[:_j] + pathlib.Path('ai/workstrip.html').read_text() + '\n  ' + body[_j:]
html = HEAD + body + '<script src="assets/site.js"></script>\n</body>\n</html>\n'
pathlib.Path(out/'index.html').write_text(html)
print('ok', len(html), len(js), len(css_main))
