# Shape Divider Sampler（decor-divider-sampler）

- 名称：Shape Divider Sampler / 区块分隔形状（五种对照）
- 分类：Page Decoration / 网页点缀（`decor`）
- 需要：纯 CSS（内嵌 SVG），无第三方库
- 说明：Five shape dividers side by side — a drifting wave, slant, curve, zigzag and torn paper — to pick the edge that fits the brand.
- 授权：库内自有，自写，无第三方代码或素材，可用于任何项目
- 属于：必备之一（区块节奏，或用颜色切换）（必备清单见 `CUSTOM SITE BUILDER/_studio/VISUAL-KIT.md` 第 2 节）
- 适合放在：深色区块的上边或下边、hero 底部、页尾顶部

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自顶部 `:root` 变量（`--primary --secondary --text --accent --surface --border --font-heading --font-body --radius --scale --speed`），改变量就能换观感。
- **site-kit 站**：一段内嵌 SVG 放在区块底部（`position:absolute; bottom:-1px`），颜色等于下一块的背景色。
- **Elementor**：Container › Style › Shape Divider（顶 / 底），原生可编辑；这里五种都有对应款。
- 动画都带 `prefers-reduced-motion` 降级；没有可操作的交互，触屏和键盘不受影响。

## 注意
- 波浪那一条会左右慢慢飘动（`.wv`，两层 SVG）；其余四条是静态形状。2026-12-24 起原来单独的波浪、斜切、曲线、撕纸条目并入这里。
- 示例文字、颜色和小图要按目标项目替换；装饰只放背景和角落，正文对比度保持 ≥ 4.5:1。
