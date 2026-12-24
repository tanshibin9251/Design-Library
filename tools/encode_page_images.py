# -*- coding: utf-8 -*-
"""由 gen_page_images.mjs 调用：把拍好的 PNG 压成 AVIF，写进 library/previews/pages/ 并更新 pages.json。
用法：py -X utf8 tools/encode_page_images.py <临时文件夹> <输出文件夹> <pages.json>
每张图从较高画质开始试，超过目标大小就降一级；任何一张超过 300KB 就报错。"""
import hashlib, io, json, os, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image

LIMIT = 300_000
PLAN = {"cover": ((62, 55, 48), 110_000), "phone": ((60, 52), 40_000), "full": ((56, 50, 44, 38), 280_000), "sec": ((58, 50, 42), 90_000)}


def encode(im, plan):
    qualities, target = PLAN[plan]
    for q in qualities:
        b = io.BytesIO(); im.save(b, "AVIF", quality=q, speed=5)
        if b.tell() <= target: break
    return b.getvalue()


def rgb(p): return Image.open(p).convert("RGB")


def one(job):
    slug, src = job
    src = Path(src); out = {"": encode(rgb(src / "cover.png").resize((1200, 750)), "cover"), "-m": encode(rgb(src / "phone.png").resize((300, 600)), "phone")}
    tiles = [rgb(p) for p in sorted(src.glob("full-*.png"), key=lambda p: int(p.stem[5:]))]
    full = Image.new("RGB", (1200, sum(t.height for t in tiles))); y = 0
    for t in tiles: full.paste(t, (0, y)); y += t.height
    out["-full"] = encode(full, "full")
    for p in src.glob("sec-*.png"): out["--" + p.stem[4:]] = encode(rgb(p), "sec")
    return slug, out


def main(tmp, outdir, index):
    meta = json.loads((Path(tmp) / "meta.json").read_text(encoding="utf-8"))
    idx = Path(index); pages = json.loads(idx.read_text(encoding="utf-8")) if idx.exists() else {}
    big, sizes = [], []
    with ProcessPoolExecutor(max(1, (os.cpu_count() or 2) - 3)) as ex:
        for slug, files in ex.map(one, [(s, str(Path(tmp) / "png" / s)) for s in meta]):
            m = meta[slug]; d = Path(outdir) / m["g"]; d.mkdir(parents=True, exist_ok=True); h = hashlib.sha1()
            too_big = [k for k, b in files.items() if len(b) > LIMIT]
            if too_big: big.append((slug, too_big)); continue
            for old in [d / f"{slug}.webp", *d.glob(f"{slug}--*.webp"), *d.glob(f"{slug}--*.avif")]: old.unlink(missing_ok=True)   # 旧格式，或已经没有的区块
            for k in sorted(files): (d / f"{slug}{k}.avif").write_bytes(files[k]); h.update(files[k]); sizes.append((len(files[k]), slug + k))
            pages[slug] = {"v": h.hexdigest()[:8], "h": m["h"], "sec": m["sec"], "pg": m["pg"]}
            idx.write_text(json.dumps(dict(sorted(pages.items())), indent=1) + "\n", encoding="utf-8", newline="\n")
    if sizes:
        sizes.sort(); print(f"{len(sizes)} 张，共 {sum(s for s, _ in sizes) / 1e6:.1f} MB，最大 {sizes[-1][0] // 1000}KB（{sizes[-1][1]}）")
    for slug, k in big: print("× 压不到 300KB 以内，保留旧图：", slug, k)
    return 1 if big else 0


if __name__ == "__main__": sys.exit(main(*sys.argv[1:4]))
