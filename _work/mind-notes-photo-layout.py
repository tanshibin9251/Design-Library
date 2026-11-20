# -*- coding: utf-8 -*-
"""Mind Notes: fix layout bugs and apply the photo approach proven on Job Atlas.
Photos are hot-linked (Unsplash / Pexels); no binaries are stored. Idempotent.
Run: py -X utf8 _work/mind-notes-photo-layout.py [--apply]   (dry run without --apply)

Fixes
 - concept flip cards collapsed: .mn-flip .in is an inline <span>, so width/height were ignored
 - footer: 4 link columns inside a 3-column grid; credits row indented
 - home: huge 3:2 forest photo -> cinematic banner; "Recent reading" heading glued to the divider
Photos
 - recent-reading rows get a thumbnail; the article page gets a lead image
"""
import json, re, sys, html
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
T = ROOT / "library/templates/mind-notes"
MARK = "/* mind-notes layout */"

IMG = {
    "forest": dict(url="https://images.unsplash.com/photo-1769954305876-248e4d4cef76", provider="unsplash",
                   source="https://unsplash.com/photos/sunlight-filtering-through-dense-green-forest-canopy-d1fCH5ngIMs",
                   author="Ian Murray", alt="Sunlight filtering through dense green forest canopy", w=3966, h=2389),
    "habits": dict(url="https://images.pexels.com/photos/8070525/pexels-photo-8070525.jpeg", provider="pexels",
                   source="https://www.pexels.com/photo/a-woman-lying-on-the-bed-while-using-her-mobile-phone-8070525/",
                   author="Ron Lach", alt="A woman lying in bed at night using a smartphone, lit by a bedside lamp", w=3804, h=2536),
    "spotlight": dict(url="https://images.pexels.com/photos/33625502/pexels-photo-33625502.jpeg", provider="pexels",
                      source="https://www.pexels.com/photo/solo-performer-under-dramatic-stage-lighting-33625502/",
                      author="Ayyeee Ayyeee", alt="A lone person standing small beneath many stage spotlights", w=5472, h=3648),
    "burnout": dict(url="https://images.pexels.com/photos/6028547/pexels-photo-6028547.jpeg", provider="pexels",
                    source="https://www.pexels.com/photo/woman-resting-at-a-table-beside-a-laptop-6028547/",
                    author="karola-g (kaboompics)", alt="Tired woman resting her head on her arms at a desk beside a laptop", w=6716, h=4477),
}
# list row (match on h3 text) -> image key
ROWS = {"Why we keep doing what we regret": "habits",
        "The spotlight effect: nobody is watching as closely as you think": "spotlight",
        "What \"burnout\" does and doesn't mean": "burnout"}

CSS = MARK + """
.mn-flip{display:block;width:100%}
.mn-flip .in{display:block}
.mn-foot .cols{grid-template-columns:repeat(4,minmax(0,1fr))}
.mn-foot .wrap{padding:0;max-width:none;margin:0}
.mn-foot .copy{max-width:78ch}
.mn-foot .dl-credits{margin-top:16px}
@media(max-width:900px){.mn-foot .cols{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:480px){.mn-foot .cols{grid-template-columns:1fr}}
.mn-band{position:relative;display:block;width:auto;box-sizing:border-box;margin:0 clamp(18px,5vw,72px);border-radius:26px;overflow:hidden;height:clamp(260px,31vw,440px);background:color-mix(in srgb,var(--c-primary) 18%,var(--c-surface))}
.mn-band img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.mn-band:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,color-mix(in srgb,var(--c-primary) 78%,transparent) 0,color-mix(in srgb,var(--c-primary) 30%,transparent) 55%,transparent 100%)}
.mn-band figcaption{position:absolute;z-index:1;left:clamp(22px,4vw,56px);bottom:clamp(22px,4vw,52px);max-width:34ch;color:#fff}
.mn-band h2{font:500 clamp(28px,3.6vw,46px)/1.15 var(--f-head);color:#fff}
.mn-band p{font:400 17px/1.7 var(--f-body);margin-top:10px;color:rgba(255,255,255,.88)}
.mn-list a[data-ph]{grid-template-columns:auto 176px 1fr auto;align-items:center}
.mn-list .th{display:block;width:176px;aspect-ratio:3/2;border-radius:14px;overflow:hidden;background:color-mix(in srgb,var(--c-secondary) 25%,var(--c-surface))}
.mn-list .th img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.mn-list a:hover .th img{transform:scale(1.06)}
@media(max-width:700px){.mn-list a[data-ph]{grid-template-columns:96px 1fr;gap:6px 16px}.mn-list a[data-ph] .n{display:none}.mn-list a[data-ph] .th{width:96px;grid-row:1/3}.mn-list a[data-ph] .m{grid-column:2}.mn-band{height:300px}}
.pagehead+.mn-sec{padding-top:clamp(28px,4vw,56px)!important}
.pagehead .wrap{max-width:none;padding-left:clamp(18px,5vw,72px);padding-right:clamp(18px,5vw,72px)}
.mn-lead{margin:1.6em 0 1.9em;border-radius:20px;overflow:hidden;aspect-ratio:16/9;background:color-mix(in srgb,var(--c-secondary) 25%,var(--c-surface))}
.mn-lead img{width:100%;height:100%;object-fit:cover;display:block}
@media(prefers-reduced-motion:reduce){.mn-list .th img,.mn-list a:hover .th img{transition:none;transform:none}}
"""


def img_url(k, w, h):
    d = IMG[k]
    if d["provider"] == "pexels":
        return f"{d['url']}?auto=compress&cs=tinysrgb&fit=crop&w={w}&h={h}"
    return f"{d['url']}?auto=format&fit=crop&w={w}&h={h}&q=80"


def tag(k, w, h, eager=False):
    d = IMG[k]
    return (f'<img src="{html.escape(img_url(k, w, h), quote=True)}" alt="{html.escape(d["alt"], quote=True)}" width="{w}" height="{h}" '
            f'loading="{"eager" if eager else "lazy"}" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display=\'none\'">')


def patch_home(s):
    # banner replaces the generic 3:2 stock figure
    band = ('<section class="mn-band" data-mn-photo><figure style="margin:0;display:contents">' + tag("forest", 1600, 610)
            + '<figcaption><h2>Room to breathe</h2><p>A pause for observation, reflection and a fresh perspective.</p></figcaption></figure></section>')
    s = re.sub(r'<section class="dl-photo-story" data-dl-photo-edition>.*?</section>', band, s, flags=re.S)
    s = re.sub(r'<section class="mn-band" data-mn-photo>.*?</section>', band, s, count=1, flags=re.S)
    # heading no longer glued to the divider
    s = s.replace('<section class="mn-sec" style="padding-top:0"><div class="mn-h"><h2>Recent reading</h2>',
                  '<section class="mn-sec"><div class="mn-h"><h2>Recent reading</h2>')

    def row(m):
        a_open, body = m.group(1), m.group(2)
        if "data-ph" in a_open:
            return m.group(0)
        h3 = html.unescape(re.search(r"<h3>(.*?)</h3>", body).group(1))
        k = ROWS.get(h3)
        if not k:
            return m.group(0)
        n = re.search(r'<span class="n">.*?</span>', body).group(0)
        rest = body.replace(n, "", 1)
        return a_open.replace("<a ", "<a data-ph ", 1) + n + '<span class="th">' + tag(k, 528, 352) + "</span>" + rest + "</a>"

    s = re.sub(r'(<a href="\{\{p:article\}\}">)(<span class="n">.*?)</a>', row, s, flags=re.S)
    return s


def patch_article(s):
    if "mn-lead" in s:
        return s
    fig = '<figure class="mn-lead">' + tag("habits", 1200, 675, eager=True) + "</figure>"
    return s.replace('<p class="lede">', fig + '<p class="lede">', 1)


EXTRA_BOOKS = [("Mindset", "Carol S. Dweck", "How beliefs about ability shape effort, setbacks and growth."),
               ("Flow", "Mihaly Csikszentmihalyi", "What deep absorption feels like, and the conditions that make it likely."),
               ("The Happiness Hypothesis", "Jonathan Haidt", "Ancient ideas about a good life, tested against modern psychology."),
               ("Quiet", "Susan Cain", "A thoughtful case for introversion in a loud world.")]


def patch_books(s):
    # the page promises eight books but listed four
    if "Mindset" in s:
        return s
    add = "".join(f"<div><h3>{t}</h3><span>{a}</span><p>{d}</p></div>" for t, a, d in EXTRA_BOOKS)
    i = s.find("</div></section>", s.find('class="mn-bk"'))
    return s[:i] + add + s[i:]


def patch_footer(s):
    items = {"forest": "Sunlight filtering through dense green forest canopy", "habits": IMG["habits"]["alt"],
             "spotlight": IMG["spotlight"]["alt"], "burnout": IMG["burnout"]["alt"]}
    lis = "".join(f'<li><a href="{IMG[k]["source"]}" target="_blank" rel="noopener noreferrer">{html.escape(v)}</a> — {html.escape(IMG[k]["author"])} ({IMG[k]["provider"].title()})</li>'
                  for k, v in items.items())
    s = re.sub(r"(<details class=\"dl-credits\">.*?<ul>).*?(</ul>)", lambda m: m.group(1) + lis + m.group(2), s, count=1, flags=re.S)
    s = s.replace('<a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">Unsplash licence</a>',
                  '<a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">Unsplash licence</a> · <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer">Pexels licence</a>')
    s = s.replace("Pexels licence</a> · <a href=\"https://www.pexels.com/license/\" target=\"_blank\" rel=\"noopener noreferrer\">Pexels licence</a>",
                  "Pexels licence</a>")
    return s


def write(p, s, do):
    old = p.read_text(encoding="utf-8")
    print(f"{p.name}: {'changed' if s != old else 'no change'}")
    if do and s != old:
        p.write_text(s, encoding="utf-8")


def main():
    do = "--apply" in sys.argv
    write(T / "pages/home.html", patch_home((T / "pages/home.html").read_text(encoding="utf-8")), do)
    write(T / "pages/article.html", patch_article((T / "pages/article.html").read_text(encoding="utf-8")), do)
    write(T / "pages/books.html", patch_books((T / "pages/books.html").read_text(encoding="utf-8")), do)
    write(T / "footer.html", patch_footer((T / "footer.html").read_text(encoding="utf-8")), do)
    nav = (T / "nav.html").read_text(encoding="utf-8")
    i = nav.find(MARK)
    if i >= 0:
        j = nav.find("</style>", i)
        nav2 = nav[:i].rstrip() + "\n" + CSS + nav[j:]
    else:
        nav2 = nav.replace("</style>", CSS + "</style>", 1)
    write(T / "nav.html", nav2, do)
    imgs = {"purpose": "Curated external stock references for template demonstrations (Unsplash and Pexels, hot-linked, no binaries stored). Replace with project-specific imagery.",
            "license_url": "https://unsplash.com/license ; https://www.pexels.com/license/", "checked_at": "2026-11-20",
            "images": [dict(id=k, source=d["source"], author=d["author"], alt=d["alt"], url=d["url"], provider=d["provider"],
                            original_width=d["w"], original_height=d["h"]) for k, d in IMG.items()]}
    if do:
        (T / "images.json").write_text(json.dumps(imgs, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        pp = ROOT / "library/photography/placements.json"
        d = json.loads(pp.read_text(encoding="utf-8"))
        if d.pop("mind-notes", None) is not None:
            pp.write_text(json.dumps(d, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            print("removed mind-notes from placements.json (replaced by banner)")
    print("applied" if do else "dry run")


main()
