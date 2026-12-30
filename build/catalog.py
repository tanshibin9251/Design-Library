# -*- coding: utf-8 -*-
"""把 library/ 扫描成一份机器可读的目录（catalog.json），给网站 /api/ 和 MCP 共用。

kind：template（整站多页模板，含风格/行业分类）· effect（动效）· transition（页面转场）· kit / part（Elementor，local_only，只在本地）· graphic（海报/缩略图/横幅/社交帖/产品图）
domain：website = template / effect / transition / kit / part；graphic = graphic
tracks：web = 手写 HTML/CSS/JS/PHP；elementor = Elementor / WordPress；graphic = 平面设计（HTML/CSS 排版 → 截图导出 PNG）
  template / effect / transition → web + elementor（同一套 token 可变成 CSS 变量，也可变成 Elementor 全局设定）
  kit / part → elementor（Envato 来源，不对外）
用法： python build/catalog.py   # 写出 library/catalog.json 并打印统计
"""
import json
import re
import sys
from pathlib import Path

import dlib
import paths as PT
from dlib import LIB, ROOT, read

ROLES = ["primary", "secondary", "text", "accent", "surface", "border"]


def kv(text, key):
    m = re.search(rf"{key}：([^　\n]+)", text)
    return m.group(1).strip() if m else ""


def title_of(text):
    return re.search(r"^# (.+)$", text, re.M).group(1).strip()


def rel(p):
    return Path(p).relative_to(ROOT).as_posix()


def make_catalog(public=False, local=False):
    tax = dlib.taxonomy()
    items = []
    for slug in dlib.template_slugs():
        x = dlib.load_template(slug, full=False)
        if public and not local and x["license"] == "local_only":
            continue
        d = x["dir"]
        sd = LIB / "styles" / slug / "DESIGN.md"
        files = dict(dir=rel(d), meta=rel(d / "template.json"), doc=rel(d / "TEMPLATE.md"), pages=rel(d / "pages"))
        if sd.exists():
            files["design_doc"] = rel(sd)
        items.append(dict(
            id=f"template:{slug}", kind="template", slug=slug, name=x["name"], name_zh=x["zh"], tracks=["web", "elementor"], local_only=(x["license"] == "local_only"),
            summary=x["tag"], summary_zh=x["line"], tags=x["types"] + x["ind"] + x["styles"], types=x["types"], industries=x["ind"], styles=x["styles"],
            page_count=len(x["pagelist"]), pages=x["pagelist"], needs=["免费"], license=x["license"], format=x["format"],
            tokens=dict(colors=x["colors"], fonts=x["fonts"], tok=x["tok"]), files=files,
            api=dict(full=f"/api/website/templates/{PT.tpl_rel(slug, x['ind'])}/{slug}.json", site_json=f"/api/website/templates/{PT.tpl_rel(slug, x['ind'])}/{slug}.site.json",
                     html_zip=f"/api/website/templates/{PT.tpl_rel(slug, x['ind'])}/{slug}-html-site.zip", php_zip=f"/api/website/templates/{PT.tpl_rel(slug, x['ind'])}/{slug}-php-site.zip"),
            preview=f"/#/template/{slug}"))
    cn = {c["id"]: c for c in tax["effect_cats"]}
    for e in dlib.load_effects():
        d = LIB / "effects" / e["cat"] / e["slug"]
        items.append(dict(
            id=f"effect:{e['slug']}", kind="effect", slug=e["slug"], name=e["name"], name_zh=e["zh"], tracks=["web", "elementor"],
            summary=e["tag"], tags=[e["cat"], e["tech"]], category=e["cat"], category_name=cn[e["cat"]]["name"], tech=e["tech"],
            needs=["纯 CSS" if e["tech"] == "css" else "CSS + 原生 JS"], license="自写，无第三方代码，可用于任何客户站",
            files=dict(doc=rel(d / "EFFECT.md"), snippet=rel(d / "snippet.html"), json=rel(d / "effect.json")),
            api=dict(snippet=f"/api/website/effects/{PT.effect_rel(e['cat'], e['slug'], 'html')}"), preview=f"/#/effect/{e['slug']}",
            usage=dict(web="把 snippet.html 整段贴进页面；颜色/字体/圆角/字号/速度都来自顶部 :root 变量。",
                       elementor="贴进 HTML widget 或 WPCode；变量放进 Site Settings › Custom CSS 可全站共用。")))
    for t in dlib.load_transitions():
        items.append(dict(
            id=f"transition:{t['slug']}", kind="transition", slug=t["slug"], name=t["name"], name_zh=t["zh"], tracks=["web", "elementor"],
            summary=t["tag"], tags=[t["group"].lower(), "page-transition"], group=t["group"], needs=["纯 CSS（View Transitions API）"], license="自写",
            files=dict(css=rel(LIB / "transitions" / t["slug"] / "transition.css")), api=dict(css=f"/api/website/transitions/{PT.transition_group(t['group'])}/{t['slug']}.css"),
            preview=f"/#/transition/{t['slug']}"))
    for g in dlib.load_graphics():
        if public and g["license"] == "local_only":
            continue
        d = g["dir"]
        sd = g["size"]
        items.append(dict(
            id=f"graphic:{g['slug']}", kind="graphic", slug=g["slug"], name=g["name"], name_zh=g["zh"], tracks=["graphic"], local_only=(g["license"] == "local_only"),
            summary=g["tag"], tags=[g["type"]] + g["styles"] + g["ind"], graphic_type=g["type"], size=sd, industries=g["ind"], styles=g["styles"],
            needs=["HTML/CSS（浏览器截图导出 PNG）"], license=g["license"], tokens=dict(colors=g["colors"], fonts=g["fonts"]),
            files=dict(dir=rel(d), meta=rel(d / "graphic.json"), html=rel(d / "graphic.html"), doc=rel(d / "DESIGN.md")),
            api=dict(full=f"/api/graphic/designs/{g['type']}/{g['slug']}.json", html=f"/api/graphic/designs/{g['type']}/{g['slug']}.html"),
            preview=f"/#/graphic/{g['slug']}"))
    for a in dlib.load_assets():
        if public and a["license"] == "local_only":
            continue
        d = a["dir"]
        items.append(dict(
            id=f"asset:{a['slug']}", kind="asset", slug=a["slug"], name=a["name"], name_zh=a["zh"], tracks=["graphic"], local_only=(a["license"] == "local_only"),
            summary=f"{a['cat']} · {a['width']}×{a['height']} · {a['format']}", tags=[a["cat"]] + a["tags"], category=a["cat"], format=a["format"],
            width=a["width"], height=a["height"], recolor=bool(a.get("recolor")), needs=["素材（SVG 可用 CSS 变色）" if a["format"] == "svg" else "素材（位图）"],
            license=a["license"], source=a.get("source", ""),
            files=dict(dir=rel(d), meta=rel(d / "asset.json"), file=rel(d / a["file"])),
            api=dict(file=f"/api/graphic/assets/{a['cat']}/{a['file']}"), preview=f"/#/asset/{a['slug']}"))
    if not public:
        for f in sorted((LIB / "kits").glob("*/KIT.md")):
            t = read(f)
            d = f.parent
            pages = sorted(p.stem for p in (d / "pages").glob("*.json"))
            items.append(dict(
                id=f"kit:{d.name}", kind="kit", slug=d.name, name=title_of(t), name_zh=title_of(t), tracks=["elementor"],
                summary=f"{len(pages)} 个页面 · {kv(t, '行业')}", tags=[kv(t, "行业")], needs=[n for n in ("Elementor Pro", "LA-Studio Element Kit", "UAE", "WooCommerce") if n in kv(t, "需要") or n in t.split("| 页面")[-1]] or ["见 KIT.md"],
                license="Envato Elements：每个新客户项目需登记授权；不可转售/公开分发，JSON 只保留在本地库",
                local_only=True, status=kv(t, "状态") or "草稿", pages=pages,
                files=dict(doc=rel(f), kit_json=rel(d / "kit.json"), pages_dir=rel(d / "pages")), preview=f"/kits/{d.name}/"))

        for f in sorted((LIB / "theme-parts").glob("*/*/PART.md")):
            t = read(f)
            d = f.parent
            need = kv(t, "需要")
            lic = re.search(r"授权：([^\n]+?)(?:　导出|$)", t)
            items.append(dict(
                id=f"part:{d.name}", kind="part", slug=d.name, name=d.name, name_zh=d.name, tracks=["elementor"],
                summary=kv(t, "风格") or "", tags=[d.parent.name], part_type=d.parent.name,
                needs=[x.strip() for x in re.split(r"[、,，]", need) if x.strip()], requires_pro="Pro" in need,
                license=(lic.group(1).strip() if lic else "见 PART.md"), local_only=d.name.startswith("luxenest"),
                status="草稿", files=dict(doc=rel(f), part_json=rel(d / "part.json")), preview=f"/parts/{d.parent.name}/{d.name}/"))


    for i in items:
        i["domain"] = "graphic" if i["kind"] in ("graphic", "asset") else "website"
    counts = {}
    for i in items:
        counts[i["kind"]] = counts.get(i["kind"], 0) + 1
    pal = dlib.palettes()
    counts["palette"] = len(pal["palettes"])
    by_track = {tr: sum(1 for i in items if tr in i["tracks"]) for tr in ("web", "elementor", "graphic")}
    by_domain = {d: sum(1 for i in items if i["domain"] == d) for d in ("website", "graphic")}
    return dict(version=2, generated_by="build/catalog.py", counts=counts, by_track=by_track, by_domain=by_domain, taxonomy=tax,
                palette_categories=[dict(id=c["id"], name=c["name"], count=sum(1 for p in pal["palettes"] if p["cat"] == c["id"])) for c in pal["cats"]], items=items)


def write_catalog():
    cat = make_catalog()
    (LIB / "catalog.json").write_text(json.dumps(cat, ensure_ascii=False, indent=1), encoding="utf-8")
    return cat


if __name__ == "__main__":
    c = write_catalog()
    print("catalog.json 已写出：", c["counts"], "按线：", c["by_track"], "按域：", c["by_domain"])
