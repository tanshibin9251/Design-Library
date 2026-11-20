# Custom Duotone Icon Set（decor-icon-set）

- 名称：Custom Duotone Icon Set / 特制图标（一套）
- 分类：Page Decoration / 网页点缀（`decor`）
- 需要：纯 CSS（内嵌 SVG），无第三方库
- 说明：Eight icons drawn with the same stroke, corners and a soft accent blob behind each — one consistent set for nav, features and contact.
- 授权：库内自有，自写，无第三方代码或素材，可用于任何项目
- 属于：必备（特制图标一套）（必备清单见 `CUSTOM SITE BUILDER/_studio/VISUAL-KIT.md` 第 2 节）
- 适合放在：导航、功能列表、联系方式、分类

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自顶部 `:root` 变量（`--primary --secondary --text --accent --surface --border --font-heading --font-body --radius --scale --speed`），改变量就能换观感。
- **site-kit 站**：图标也写进 `_design/art/` 生成器，跟插画同一套线宽；导航和底栏用同一批。
- **Elementor**：SVG 上传后用 Icon / Icon Box / Icon List widget（自定义 SVG 图标）；或整套做成 Custom Icons（Pro）。
- 动画都带 `prefers-reduced-motion` 降级；没有可操作的交互，触屏和键盘不受影响。

## 注意
- 线宽 1.8、圆角端点、同一种强调色块；不要混用不同图标库。
- 示例文字、颜色和小图要按目标项目替换；装饰只放背景和角落，正文对比度保持 ≥ 4.5:1。
