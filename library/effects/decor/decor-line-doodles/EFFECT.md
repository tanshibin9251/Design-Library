# Line Doodle Band（decor-line-doodles）

- 名称：Line Doodle Band / 线描花纹
- 分类：Page Decoration / 网页点缀（`decor`）
- 需要：纯 CSS（内嵌 SVG），无第三方库
- 说明：Single-colour line doodles fill the right side of a title area and fade out with a mask, each doodle used once.
- 授权：库内自有，自写，无第三方代码或素材，可用于任何项目
- 属于：必备之一（背景层次的装饰背景）（必备清单见 `CUSTOM SITE BUILDER/_studio/VISUAL-KIT.md` 第 2 节）
- 适合放在：分类页 / 文章标题区、页尾、浅色大区块

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自顶部 `:root` 变量（`--primary --secondary --text --accent --surface --border --font-heading --font-body --radius --scale --speed`），改变量就能换观感。
- **site-kit 站**：范例：recipe 的 `lines-*.svg`（一排不重复，避开这一页已用到的图）、页尾 `footer-lines.svg`。
- **Elementor**：SVG 当 Container 背景图（右侧、不重复），或子主题 CSS 加遮罩淡出。
- 动画都带 `prefers-reduced-motion` 降级；没有可操作的交互，触屏和键盘不受影响。

## 注意
- 不要平铺（同一个图会重复很多次）；颜色很淡；示范里的小图要照项目概念重画。
- 示例文字、颜色和小图要按目标项目替换；装饰只放背景和角落，正文对比度保持 ≥ 4.5:1。
