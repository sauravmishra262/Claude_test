"""Thumbnails for the Gita 18-chapter video (owner's AI images + text panel). python3 make.py  then  node shot.js"""
V = {  # name: (image, bg-size width px, bg x, bg y, question lines, extra css)
 "a": ("g24", 1340, 220, -10, ["अर्जुन ने आख़िर", "में क्या कहा?"], ""),
 "b": ("g26", 1340, 260, 0, ["हर उलझन", "का जवाब"], ""),
 "c": ("g03", 1340, 250, -10, ["अर्जुन क्यों", "रो पड़ा?"], ""),
}
for n, (img, w, x, y, q, css) in V.items():
    open(f"{n}.html", "w").write(f"""<!doctype html><meta charset=utf-8><style>
@font-face {{ font-family: B; src: url(Baloo2.ttf); font-weight: 400 800; }}
*{{margin:0;box-sizing:border-box}} body{{width:1280px;height:720px;overflow:hidden;position:relative;font-family:B;background:#120618}}
.img{{position:absolute;inset:0;background:url(../../../assets/gita/ai/{img}.jpg) no-repeat;background-size:{w}px auto;background-position:{x}px {y}px;filter:saturate(1.18) contrast(1.1)}}
.vig{{position:absolute;inset:0;background:radial-gradient(ellipse at 900px 340px,rgba(0,0,0,0) 45%,rgba(15,0,10,.55) 100%)}}
.edge{{position:absolute;left:0;top:0;bottom:0;width:574px;background:#ffd21a;clip-path:polygon(0 0,100% 0,86.3% 100%,0 100%)}}
.panel{{position:absolute;left:0;top:0;bottom:0;width:560px;background:linear-gradient(160deg,#2a0d1c 0%,#0e0418 100%);clip-path:polygon(0 0,100% 0,86% 100%,0 100%)}}
.l1{{position:absolute;left:36px;top:34px;font-weight:800;font-size:68px;line-height:1.25;padding-top:8px;color:#fff;white-space:nowrap}}
.l2{{position:absolute;left:30px;top:112px;font-weight:800;font-size:112px;line-height:1.2;padding-top:14px;color:#ffd21a;white-space:nowrap;text-shadow:0 6px 0 #5a2a00}}
.q{{position:absolute;left:30px;top:310px;padding:16px 24px 6px;background:#e8202a;border-radius:16px;color:#fff;font-weight:800;font-size:64px;line-height:1.12;box-shadow:0 7px 0 #000;transform:rotate(-2deg);white-space:nowrap}}
.learn{{position:absolute;left:36px;bottom:36px;font-weight:800;font-size:31px;color:#8ae8ff;white-space:nowrap}}
{css}</style>
<div class=img></div><div class=vig></div><div class=edge></div><div class=panel></div>
<div class=l1>पूरी भगवद गीता</div><div class=l2>14 मिनट में</div>
<div class=q>{q[0]}<br>{q[1]}</div>
<div class=learn>✅ 18 अध्याय · आसान भाषा में</div>""")
