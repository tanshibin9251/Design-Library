# Gradient Backgrounds（decor-gradient-trio）

- 名称：Gradient Backgrounds / 渐层背景（线性 / 放射 / 网格）
- 分类：Page Decoration / 网页点缀（`decor`）
- 需要：纯 CSS（内嵌 SVG），无第三方库
- 说明：Three gradient recipes side by side: linear, radial glow and mesh gradient, all from the theme colours.
- 授权：库内自有，自写，无第三方代码或素材，可用于任何项目
- 属于：必备之一（颜色或渐层背景）（必备清单见 `CUSTOM SITE BUILDER/_studio/VISUAL-KIT.md` 第 2 节）
- 适合放在：hero、CTA、卡片顶部、深色区块

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自顶部 `:root` 变量（`--primary --secondary --text --accent --surface --border --font-heading --font-body --radius --scale --speed`），改变量就能换观感。
- **site-kit 站**：直接写在 `site.css`，颜色用站的变量；网格渐层用几层 `radial-gradient` 叠。
- **Elementor**：Container › Background › Gradient（线性 / 放射）；网格渐层用子主题 CSS 或多层背景。颜色引用 Global Colors。
- 动画都带 `prefers-reduced-motion` 降级；没有可操作的交互，触屏和键盘不受影响。

## 注意
- 渐层上的文字检查对比度；网格渐层流动要很慢。
- 示例文字、颜色和小图要按目标项目替换；装饰只放背景和角落，正文对比度保持 ≥ 4.5:1。
