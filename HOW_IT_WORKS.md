# Design Library 如何运作

## 数据流

1. 资源文件先放 `_work/inbox/`，检查来源、许可、依赖和重复情况。
2. 导入工具或人工把规范化内容写入 `library/`，更新必要的 order / taxonomy。
3. `build/dlib.py` 读取原始数据，`catalog.py` 组织目录；同一批读取与导出模块供 MCP 使用。
4. `build/build.py` 写本地 catalog / INDEX，再生成不含受限条目的公共目录、manifest、API 和缩略图副本。下载包不放进公开输出，由网站在浏览器里现打包。
5. Hostinger 的 `index.php` 输出外壳并嵌入 manifest。前端由 hash 路由切换列表和预览，较重的详情在打开时加载。
6. 用户在浏览器预览、定制、复制、下载，或由本地 MCP 搜索及导出。

## 网站与本地库不同

网站是公开资源的浏览与复用端；目前没有网页端入库后台。新增资源仍通过本地文件及脚本完成。

本地目录包含受限条目，公共目录排除 `local_only`。色板为共用资源。Website / Graphic 是内容领域；web / elementor 是使用路线，不能混为同一层分类。

`fragments` 模板由 nav、footer 与页面内容组成，可按参数定制；`documents` 是导入整页，保留原 CSS，不保证可以用相同参数换色。Elementor 下载包提供 tokens、提示词和 HTML 参考，不是原生 Elementor 导入文件。

## 浏览器状态

`build/src/app.js` 把列表筛选写进网址（`#/?s=template&g=food,beauty&sty=warm&q=咖啡&o=pages`），刷新、返回和分享都会保留。`s` 是 template / effect / transition / asset / graphic；`#/parts/<区块>` 是按区块找；`#/saved` 是项目；`#/client?…` 是给客户看的页面。旧网址继续可用：`#/compare` 会打开项目页，已合并的风格 id 由 `STY_OLD` 对应，合并掉的分隔线由 `MOVED` 转过去。以后再合并风格或条目，要在这两处补上对应。

每套模板只归一个行业、一种风格、一个类型。网站上的行业组（`WHO`）来自 `library/taxonomy.json` 的 `client_groups`，每个行业 id 只属于一组；首页的感觉（`FEEL`）就是 taxonomy 的风格。`dlib.category_errors()` 会检查，不符合就停止 build，这样每一组的数字加起来一定等于总数。旧网址 `g=shop` 会转成类型「网店」，没有模板在用的行业 id 会转成它所属的组。

项目存在 localStorage 的 `dl_projects_v1`，最多 30 个。`library-state.js` 负责验证、迁移旧收藏和合并备份。2026-12-24 起每个项目可以有 `itemNotes`（每一项的备注）和 `brand`（客户名称、两种颜色、缩小过的 PNG Logo），旧备份没有这两项也能恢复。

套上客户品牌后，卡片会从图片换成真的页面（滑到附近才载入，离开就移除），名称和 Logo 由 `PVJS` 换到页头。`PVJS` 和滚动动画只存在于预览，下载的文件不会有；下载的文件会带上当时选的颜色和字体，店名仍是示范内容。

界面只有浅色（2026-12-24 起拿掉深色切换，旧的 `dl_theme` 不再读取）。

## 版面

全站用满窗口宽度，没有最大栏宽。`app.css` 开头的变量管尺寸：`--hd` 页头高、`--rail` 导航宽、`--side` 左栏宽、`--mp` 内容左右留白。页头、导航和页脚是深色（`--bar`、`--bar2`、`--bar3`），内容是浅色。页脚上缘的色带由 `byHue` 画出，每一格是一套模板的颜色。`shell(目前的导航, 内容, 左边的面板)` 负责整个外框：页头和搜索、深色导航栏（`.rail`）、左边面板（`.ctx`）、右边内容。导航图标画在 `ICON`，跟 logo 同一个画法：一个实心形状站在橙色横条上，新增时照这个画。

- 首页 `homeView`：上面深色区由 `recsHTML` 放大一套推荐，列出颜色、字体和适合的客户，右边可以换另外几套（`S.rec`）。下面是按颜色找、区块、目前的项目、效果、按行业找和最近看过（`dl_recent`，最多 8 套）。
- 找网站 `findView`：左边的筛选由 `facetsHTML` 算出来，数量会跟着其他筛选变。`g`（行业）可以多选，`col` 是颜色（分类在 `HUES`，由 `hueOf` 算出），`o` 是排序。
- 打开模板 `viewerView`：页面清单、预览、资料三栏。`big()` 是全屏预览，不会重新载入预览。
- 区块、效果、素材共用 `listPage`：左边 `ctxInner` 是分类，中间 `listResults` 是卡片，右边 `peekHTML` 放大看。宽度 1080px 以下，右边改成从底部滑上来的面板，左边改成抽屉。
- 项目 `projectView`：候选并排比较、备注、客户品牌和要求。

有列表的页面改了筛选之后都走 `relist()`，它会一起更新左边、中间、右边、数量和网址。

## 卡片用的图片

`library/previews/pages/<大组>/` 放每套模板的高清图，全部是 AVIF，宽 1200px，每张不超过 300KB：

- `<slug>.avif`：电脑封面（1200×750）。列表只载入这一张和手机画面。
- `<slug>-m.avif`：手机画面。
- `<slug>-full.avif`：整页长图，鼠标停在卡片上才载入。
- `<slug>--<区块>.avif`：价格、常见问题、联系、团队和页脚。

`node tools/gen_page_images.mjs` 用本机 Chrome 拍图，再交给 `tools/encode_page_images.py` 压缩（需要 Pillow 11.3 以上），索引写在 `library/previews/pages.json`。封面拍到空白会自动重拍，压不到 300KB 会报错并保留旧图。改了模板首页、价格、常见问题、联系、团队或页脚的样子之后，要用 `--only <slug>` 重拍；工具不会自己发现内容改过。浏览器读不了 AVIF 时，卡片会换成下面的 640×400 JPG。卡片的中文简介来自 `template.json` 的 `line`，没填就显示英文 `tag`。

640×400 缩略图仍由 `tools/gen_previews.py` 产生，给效果卡片、目录和旧网址使用。

## 本地构建与预览

在项目根目录执行：

```powershell
py -X utf8 build/build.py
py -X utf8 build/build.py --serve
```

`--serve` 会先构建，并使用 8080；有 PHP 时启动 PHP 服务，否则复制输出到临时目录并拼出静态首页。当前 fallback 仍可能遇到 Windows 长路径问题；旧笔记描述的「不复制、内存拼首页」不是目前代码实现。不要为了预览复制整棵目录到很深的路径。

`py -X utf8 build/build.py --local` 构建本地版：连 `local_only` 的模板也显示，输出到 `%LOCALAPPDATA%\design-library-local`（不在项目里，不进 Git、Google Drive 和上传清单），用 `node tools/check/serve.mjs --local` 打开。公开版构建会跳过 `local_only` 模板的网页、下载包和缩略图。

预览前确认端口未被其它站占用，并核对页面标题。不要停止用户其它 PHP 进程。浏览器不能直接访问受 `.htaccess` 保护的 data / includes；前端公开请求使用 API。

## 构建副作用与上传

推荐使用 `.github/workflows/deploy.yml`：main push 后构建并检查，`tools/publish_deploy.py` 把网站文件发布到 deploy，Hostinger 连接该分支自动更新。流程与一次性设置见 `docs/GITHUB_DEPLOYMENT.md`。下面的上传基线机制仅用于本地手动上传，不参与 GitHub 自动部署。

- 构建清理 `public_html/` 子项，保留根目录与 `.vscode/`，随后重建输出。不要把手工内容放在输出目录。
- 正常 CLI 构建还生成 `_work/upload/files/` 和 `UPLOAD.md`，会重建该上传暂存目录。
- 注意：当前仓库曾把旧的 `_work/upload/files (1)/` 纳入 Git；CLI 构建清理该目录会造成无关删除。检查 git diff，恢复旧暂存文件；不要把这类删除混进功能提交。自动部署使用干净 checkout，不依赖这些旧包。
- 差异基于上次 `--mark-uploaded` 基线；没有基线时列出全量。文本哈希忽略 CRLF 差异，ZIP 按条目名和 CRC 比较，不是直接比较 ZIP 字节。
- 本地构建不会上传。`build/deploy.py` 会真正联网读取部署配置并上传，不可作为验证命令。
- 上传清单出现删除项时，用户先核对再处理；不要照旧文档直接清空服务器目录。
- 用户确认上传完成后才运行 `py -X utf8 build/build.py --mark-uploaded`。该操作写入本地基线并追加 `_work/upload_log.md`；它与根目录人工维护的 `UPLOAD_LOG.md` 用途不同。

## MCP

依赖在 `mcp-server/requirements.txt`；入口为 `mcp-server/server.py`。客户端注册方式各自管理，仓库提供 `.mcp.json.example` 供 Claude 配置参考。

常用流程：`library_overview` → `search_library` → 读取对应说明 → `get_template` / `get_effect` / `get_graphic` / `get_asset` → 导出。

MCP `_items()` 直接调用目录生成逻辑读取源文件，不依赖已生成 catalog 才能发现新增条目。网站仍需构建才能更新。导出目的目录使用绝对路径，默认不覆盖已存在文件。

## 检查范围

手机审计针对模板页面和效果 demo，不覆盖库网站全部导航、弹窗和 Guide。UI 改动需另外检查。小目标目前按 40px 警告，不会单独导致失败；项目设计目标为 44px。

当前未见统一的全库 schema / 许可 / 重复 / 坏链检查入口。构建成功不等于所有内容均已验收。建议实现的检查与验收条件见 `docs/WEBSITE_REVIEW.md`。

## 网站检查信号

build/template_review.py 读取模板源码中的 img、占位符、form 等信号，写入 manifest 的 review 字段，供「看说明」显示。它不解析全部 CSS 图片，也不是视觉或业务流程验收。Guide 的正文源在 build/src/guide.html。状态工具检查运行 `node tools/test_library_state.cjs`。

## 模板交互基础层

fragments 经 dlib.load_template → template_enhance.enhance 加入 library/runtime/template-ux.css、template-ux.js、template-commerce.js；除已完成独立示范的 cafe-bakery 外共用。可选 templates/<slug>/interactions.js 同步嵌入。层内只补静态演示，不连接外部服务；已有专属处理器不按表单外观判定为坏。维护共用层后必须重建导出，验证预览与独立 HTML/PHP 一致。图片清单在各模板 images.json，公共摄影来源总索引在 library/photography/remote.json；placements.json 记录编辑意图，不在 build 中重复写源文件。
