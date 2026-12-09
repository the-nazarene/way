#!/usr/bin/env python3
"""Five share posts for The Way, each as a square (1080 x 1080), a story (1080 x 1920)
and a wide link preview (1200 x 630).
Run from the repo root:  python3 print/share-posts/make.py site/src
Needs Google Chrome and the macOS fonts Avenir Next / Avenir Next Condensed."""
import subprocess, pathlib
HERE = pathlib.Path(__file__).parent
import sys, tempfile
# No argument: drafts beside this script. With a folder argument: site files named share-*.png.
if len(sys.argv) > 1:
    OUT, PREFIX, SRC = pathlib.Path(sys.argv[1]).resolve(), "share-", pathlib.Path(tempfile.mkdtemp())
else:
    OUT, PREFIX, SRC = HERE.parent / "round 2 (thesis)", "", HERE / "round2"
OUT.mkdir(exist_ok=True)
SRC.mkdir(exist_ok=True)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

BASE = """
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1080px; height: 1080px; overflow: hidden; background: #fff; }
.page { width: 1080px; height: 1080px; position: relative; overflow: hidden; padding: 58px 64px; color: #000; font-family: "Avenir Next", sans-serif; }
.strip { font-family: "Avenir Next Condensed"; font-weight: 700; font-size: 23px; letter-spacing: .22em; text-transform: uppercase; }
.blk { font-family: "Avenir Next Condensed"; font-weight: 900; text-transform: uppercase; background: #000; color: #fff; line-height: .88; letter-spacing: -.02em; width: max-content; transform: rotate(-2deg); position: relative; }
.tape { position: absolute; width: 200px; height: 44px; background: repeating-linear-gradient(90deg, #cfcfcf 0 9px, #dcdcdc 9px 18px); opacity: .95; z-index: 3; }
.stamp { position: absolute; border: 6px solid #000; background: #fff; font-family: "Avenir Next Condensed"; font-weight: 900; text-align: center; line-height: 1; letter-spacing: .06em; text-transform: uppercase; }
.stamp small { display: block; font-weight: 700; letter-spacing: .24em; margin-top: 5px; }
.url { position: absolute; left: 64px; bottom: 56px; font-family: "Avenir Next Condensed"; font-weight: 900; font-size: 56px; line-height: 1; text-transform: uppercase; }
.open { position: absolute; left: 64px; bottom: 124px; font-family: "Avenir Next Condensed"; font-weight: 800; font-size: 21px; letter-spacing: .16em; text-transform: uppercase; }
.v cite { display: block; font-style: normal; font-family: "Avenir Next Condensed"; font-weight: 800; font-size: 23px; letter-spacing: .12em; text-transform: uppercase; margin-top: 8px; }
"""

STRIP = '<div class="strip">Not a church · Not a denomination · A library</div>'
OPEN = ('<div class="open">An open library · Read it · Check it · Help build it</div>'
        '<div class="url">nazareneway.com</div>')

LOOKS = {}

LOOKS["1-the-answer"] = ("""
.blk { font-size: 60px; padding: 16px 24px 20px; margin: 62px 0 0 -4px; }
.tape { width: 150px; height: 36px; }
.t1 { top: 122px; left: 10px; transform: rotate(-24deg); } .t2 { top: 112px; left: 800px; transform: rotate(18deg); }
.ans { font-family: "Avenir Next Condensed"; font-weight: 900; font-size: 92px; line-height: .96; letter-spacing: -.02em; text-transform: uppercase; margin-top: 50px; white-space: nowrap; }
.sub { font-weight: 500; font-size: 34px; line-height: 1.22; margin-top: 34px; max-width: 600px; }
.stamp { right: 60px; bottom: 170px; font-size: 44px; padding: 12px 20px 8px; transform: rotate(8deg); } .stamp small { font-size: 19px; }
""", STRIP + """
<span class="tape t1"></span><span class="tape t2"></span>
<div class="blk">What did Jesus actually teach?</div>
<div class="ans">Love God.<br>Love your neighbor.<br>Keep the Golden Rule,<br>toward every creature.</div>
<p class="sub">That is the foundation. Everything else in the library is built on it.</p>
<div class="stamp">The<small>foundation</small></div>
""" + OPEN)

LOOKS["2-without-blood"] = ("""
.blk { font-size: 124px; padding: 20px 30px 28px; margin: 70px 0 34px -4px; }
.t1 { top: 128px; left: 14px; transform: rotate(-24deg); } .t2 { top: 112px; left: 640px; transform: rotate(18deg); }
.say { font-weight: 500; font-size: 33px; line-height: 1.24; max-width: 900px; margin-bottom: 26px; }
.say b { font-weight: 800; }
.v { border-top: 4px dashed #000; padding: 20px 0 18px; }
.v p { font-weight: 600; font-size: 39px; line-height: 1.17; }
.stamp { right: 60px; bottom: 150px; font-size: 44px; padding: 12px 18px 8px; transform: rotate(8deg); } .stamp small { font-size: 17px; }
""", STRIP + """
<span class="tape t1"></span><span class="tape t2"></span>
<div class="blk">God forgives<br>without blood.</div>
<div class="stamp">Cornerstone<small>held firmly</small></div>
<p class="say"><b>The debt is dropped, not transferred.</b> Every time Jesus is asked how a person is saved, he answers with repentance, mercy, keeping the commandments and forgiving others. Never with his own death.</p>
<div class="v"><p>“If ye forgive men their trespasses, your heavenly Father will also forgive you.”<cite>Jesus · Matthew 6:14 · KJV</cite></p></div>
""" + OPEN)

LOOKS["3-mercy"] = ("""
html, body { background: #000; } .page { color: #fff; }
.q { font-family: "Avenir Next Condensed"; font-weight: 900; font-size: 158px; line-height: .9; letter-spacing: -.02em; text-transform: uppercase; margin-top: 76px; }
.q span { background: #fff; color: #000; padding: 0 16px; display: inline-block; transform: rotate(-2deg); }
.cite { font-family: "Avenir Next Condensed"; font-weight: 800; font-size: 27px; letter-spacing: .16em; text-transform: uppercase; margin-top: 36px; }
.sub { font-weight: 600; font-size: 36px; line-height: 1.2; margin-top: 14px; max-width: 900px; }
.tape { background: repeating-linear-gradient(90deg, #8a8a8a 0 9px, #a2a2a2 9px 18px); }
.t1 { top: 128px; left: 6px; transform: rotate(-24deg); }
.stamp { right: 64px; bottom: 60px; border-color: #fff; background: #000; color: #fff; font-size: 46px; padding: 11px 20px 8px; transform: rotate(-6deg); } .stamp small { font-size: 19px; }
""", STRIP + """
<span class="tape t1"></span>
<div class="q">“I will have<br><span>mercy,</span> and<br>not<br>sacrifice.”</div>
<div class="cite">Jesus, quoting Hosea · Matthew 9:13 · KJV</div>
<p class="sub">He said it twice. Sacrifice was never what God wanted.</p>
<div class="stamp">Read it<small>yourself</small></div>
<div class="url">nazareneway.com</div>""")

LOOKS["4-what-we-hold"] = ("""
.blk { font-size: 112px; padding: 16px 28px 24px; margin: 66px 0 30px -4px; }
.t1 { top: 126px; left: 14px; transform: rotate(-24deg); } .t2 { top: 110px; left: 520px; transform: rotate(18deg); }
.r { display: grid; grid-template-columns: 54px 1fr; gap: 20px; align-items: center; border-top: 4px dashed #000; padding: 12px 0 11px; }
.dot { width: 54px; height: 54px; border-radius: 50%; background: #000; color: #fff; font-family: "Avenir Next Condensed"; font-weight: 900; font-size: 34px; display: flex; align-items: center; justify-content: center; transform: rotate(-8deg); }
.r h2 { font-family: "Avenir Next Condensed"; font-weight: 800; font-size: 39px; line-height: 1; text-transform: uppercase; white-space: nowrap; }
.end { border-top: 4px dashed #000; }
.stamp { right: 64px; bottom: 52px; font-size: 44px; padding: 12px 18px 8px; transform: rotate(8deg); } .stamp small { font-size: 18px; }
.open { bottom: 112px; } .url { font-size: 50px; bottom: 48px; }
""", STRIP + """
<span class="tape t1"></span><span class="tape t2"></span>
<div class="blk">What we hold</div>
<div class="stamp">Seven<small>cornerstones</small></div>
<div class="r"><div class="dot">1</div><h2>His words come first.</h2></div>
<div class="r"><div class="dot">2</div><h2>The Father is the Most High.</h2></div>
<div class="r"><div class="dot">3</div><h2>James carried it on.</h2></div>
<div class="r"><div class="dot">4</div><h2>Jesus over Paul.</h2></div>
<div class="r"><div class="dot">5</div><h2>Sacrifice was never what God wanted.</h2></div>
<div class="r"><div class="dot">6</div><h2>God forgives without blood.</h2></div>
<div class="r"><div class="dot">7</div><h2>The way is what you do, not what you believe.</h2></div>
<div class="end"></div>
""" + OPEN)

LOOKS["5-what-you-do"] = ("""
.no { font-family: "Avenir Next Condensed"; font-weight: 900; font-size: 92px; line-height: .97; letter-spacing: -.02em; text-transform: uppercase; white-space: nowrap; }
.no.a { margin-top: 70px; } .no.b { margin-top: 36px; }
.blk { font-size: 150px; padding: 14px 32px 26px; margin: 30px 0 0 -6px; }
.t1 { top: 268px; left: 10px; transform: rotate(-24deg); } .t2 { top: 246px; left: 720px; transform: rotate(18deg); }
.v { margin-top: 44px; border-top: 4px dashed #000; padding-top: 22px; max-width: 640px; }
.v p { font-weight: 600; font-size: 37px; line-height: 1.17; }
.stamp { right: 60px; bottom: 190px; font-size: 48px; padding: 12px 20px 8px; transform: rotate(8deg); } .stamp small { font-size: 20px; }
""", STRIP + """
<div class="no a">The way is</div>
<span class="tape t1"></span><span class="tape t2"></span>
<div class="blk">What you do,</div>
<div class="no b">not what you believe.</div>
<div class="v"><p>“If thou wilt enter into life, keep the commandments.”<cite>Jesus · Matthew 19:17 · KJV</cite></p></div>
<div class="stamp">Read it<small>yourself</small></div>
""" + OPEN)

def shot(html, png, size):
    subprocess.run([CHROME, "--headless=new", "--hide-scrollbars", "--force-device-scale-factor=1",
                    f"--screenshot={png}", f"--window-size={size}", html.as_uri()], check=True, capture_output=True)

# Story format: the same square set in the middle of a 1080 x 1920 canvas,
# clear of the top and bottom bands the Instagram and Facebook apps cover.
STORY = "html, body { height: 1920px; } .page { position: absolute; top: 400px; left: 0; }"

for name, (css, body) in LOOKS.items():
    for kind, extra, size in (("", "", "1080,1080"), ("-story", STORY, "1080,1920")):
        html = SRC / f"{name}{kind}.html"
        html.write_text(f'<!doctype html><html><head><meta charset="utf-8"><style>{BASE}{css}{extra}</style></head><body><div class="page">{body}</div></body></html>')
        shot(html, OUT / f"{PREFIX}{name}{kind}.png", size)
    print(name)

# Wide format (1200 x 630): the link preview Facebook shows when a post's page is shared.
WBASE = """
html, body { width: 1200px; height: 630px; }
.page { width: 1200px; height: 630px; padding: 38px 56px; }
.strip { font-size: 19px; } .open { display: none; }
.url { left: 56px; bottom: 36px; font-size: 44px; }
.tape { width: 150px; height: 34px; }
.stamp { right: 56px; bottom: 40px; top: auto; font-size: 40px; padding: 10px 18px 7px; transform: rotate(7deg); } .stamp small { font-size: 17px; }
"""
WIDE = {
"1-the-answer": """
.blk { font-size: 46px; padding: 12px 20px 15px; margin: 34px 0 0 -4px; }
.t1 { top: 78px; left: 8px; } .t2 { top: 70px; left: 640px; }
.ans { font-size: 78px; margin-top: 30px; } .sub { display: none; }
""",
"2-without-blood": """
.blk { font-size: 128px; padding: 18px 30px 26px; margin: 46px 0 30px -4px; }
.t1 { top: 86px; left: 8px; } .t2 { top: 74px; left: 700px; }
.say { font-size: 0; margin: 0; } .say b { font-size: 34px; } .v { display: none; }
""",
"3-mercy": """
.q { font-size: 112px; margin-top: 44px; }
.t1 { top: 84px; left: 4px; }
.cite { font-size: 22px; margin-top: 26px; } .sub { font-size: 30px; margin-top: 8px; max-width: 760px; }
.stamp { border-color: #fff; transform: rotate(-6deg); }
""",
"4-what-we-hold": """
.blk { font-size: 76px; padding: 12px 22px 18px; margin: 34px 0 22px -4px; }
.t1 { top: 84px; left: 6px; } .t2 { top: 82px; left: 330px; }
.rows { columns: 2; column-gap: 40px; }
.r { grid-template-columns: 44px 1fr; gap: 14px; padding: 7px 0 6px; break-inside: avoid; border-top-width: 3px; }
.dot { width: 44px; height: 44px; font-size: 27px; } .r h2 { font-size: 29px; white-space: normal; }
.end { display: none; }
.url { font-size: 44px; bottom: 36px; }
""",
"5-what-you-do": """
.no { font-size: 70px; } .no.a { margin-top: 36px; } .no.b { margin-top: 26px; }
.blk { font-size: 132px; padding: 10px 30px 22px; margin: 22px 0 0 -6px; }
.t1 { display: none; } .t2 { top: 150px; left: 640px; }
.v { display: none; }
""",
}
for name, (css, body) in LOOKS.items():
    if name == "4-what-we-hold":
        body = body.replace('<div class="r">', '<div class="rows"><div class="r">', 1).replace('<div class="end">', '</div><div class="end">', 1)
    body = body.replace("not<br>sacrifice", "not sacrifice")
    html = SRC / f"{name}-wide.html"
    html.write_text(f'<!doctype html><html><head><meta charset="utf-8"><style>{BASE}{css}{WBASE}{WIDE[name]}</style></head><body><div class="page">{body}</div></body></html>')
    shot(html, OUT / f"{PREFIX}{name}-wide.png", "1200,630")

if not PREFIX:
    sheet = SRC / "sheet.html"
    sheet.write_text('<body style="margin:0;background:#888;display:flex;flex-wrap:wrap;gap:12px;padding:12px">'
                     + ''.join(f'<img src="{(OUT / (n + "-story.png")).as_uri()}" width="300">' for n in LOOKS) + '</body>')
    shot(sheet, OUT / "all-five-stories.png", "1580,560")
