# Colour Block Rhythm（decor-color-rhythm）

- 名称：Colour Block Rhythm / 颜色背景（区块节奏）
- 分类：Page Decoration / 网页点缀（`decor`）
- 需要：纯 CSS（内嵌 SVG），无第三方库
- 说明：Sections alternate light, brand, tinted and dark backgrounds so a long page has rhythm.
- 授权：库内自有，自写，无第三方代码或素材，可用于任何项目
- 属于：必备（区块节奏，或用 shape divider）（必备清单见 `CUSTOM SITE BUILDER/_studio/VISUAL-KIT.md` 第 2 节）
- 适合放在：整页的区块安排

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自顶部 `:root` 变量（`--primary --secondary --text --accent --surface --border --font-heading --font-body --radius --scale --speed`），改变量就能换观感。
- **site-kit 站**：在 `site.css` 给区块加背景；深色只放 hero、页尾、一条速查带。
- **Elementor**：每个 Container 设 Background › Classic，颜色引用 Global Colors。
- 动画都带 `prefers-reduced-motion` 降级；没有可操作的交互，触屏和键盘不受影响。

## 注意
- 不要整页一路同样的白底卡片；也不要每个区块都换色。
- 示例文字、颜色和小图要按目标项目替换；装饰只放背景和角落，正文对比度保持 ≥ 4.5:1。
