# 检查工具

先建置：`py -X utf8 build/build.py`，在项目根目录跑。需要 Node、Chrome；`php` 也要装好。

| 指令 | 做什么 |
|---|---|
| `node tools/check/template.mjs <slug>` | 一套模板全部检查：七种宽度的版面、对比和按钮、操作、HTML 和 PHP 下载包、库的预览、减少动画、没有脚本 |
| `node tools/check/template.mjs <slug> --look` | 拍两张总图到 `_work/check/`，用眼睛看一次 |
| `node tools/check/template.mjs <slug> --local` | 给 `local_only` 的模板用（可以加 `--look`）：先跑 `py -X utf8 build/build.py --local`；查导出的文件和本地版的预览，不经过 `public_html` |
| `node tools/check/site.mjs` | 全站操作测试 |
| `node tools/check/serve.mjs` | 开本地预览 `http://127.0.0.1:8095/`；加 `--local` 开本地版，看得到 `local_only` 的模板 |

- 「错」一定要修。「看看」是提醒，可能是故意的（例如照片压字、看不见的说明文字）。
- 每套模板的操作测试放在 `acts/<slug>.mjs`，照现有的写；`<slug>.seed.js` 是检查前先放进浏览器的资料，可以不写。
- 没有查的：Safari、Firefox、真手机、真的导入 Elementor。
