"""把一套模板导出成 HTML 和 PHP 压缩包，放进指定的临时文件夹，给 template.mjs 和 gen_page_images.mjs 用。
documents 模板只有一个 -site.zip。公开网站里不放压缩包，所以检查工具都从这里现做。
不碰 public_html，也不改授权标记。用法：py -X utf8 tools/check/export_local.py <slug> <文件夹>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "build"))
import dlib, site_export as SE
slug, out = sys.argv[1], Path(sys.argv[2])
if (dlib.ROOT / "public_html").resolve() in [out.resolve(), *out.resolve().parents]: sys.exit("× 不可以导出到 public_html")
x = dlib.load_template(slug, full=True)
if x["format"] != "fragments":
    (out / f"{slug}-site.zip").write_bytes(SE.make_zip(SE.raw_files(x))); sys.exit()
t = SE.settings(x)
(out / f"{slug}-html-site.zip").write_bytes(SE.make_zip(SE.zip_html(x, t)))
(out / f"{slug}-php-site.zip").write_bytes(SE.make_zip(SE.zip_php(x, t)))
