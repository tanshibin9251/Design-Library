# Floating Shapes Background（decor-floating-shapes）

- 名称：Floating Shapes Background / 动画背景（漂浮形状）
- 分类：Page Decoration / 网页点缀（`decor`）
- 需要：纯 CSS（内嵌 SVG），无第三方库
- 说明：Simple geometric shapes — dots, rings, triangles, squiggles — drift slowly behind the content. Lighter than particles, no canvas.
- 授权：库内自有，自写，无第三方代码或素材，可用于任何项目
- 属于：点缀（必备清单见 `CUSTOM SITE BUILDER/_studio/VISUAL-KIT.md` 第 2 节）
- 适合放在：hero、404、空状态、活动页

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自顶部 `:root` 变量（`--primary --secondary --text --accent --surface --border --font-heading --font-body --radius --scale --speed`），改变量就能换观感。
- **site-kit 站**：形状可以画成跟站概念有关的小物（例：recipe 的辣椒、八角），放在 `::before` 里慢慢漂。
- **Elementor**：Container 里放绝对定位的 Image（SVG）+ Motion Effects；或子主题 CSS 作用于该 Container。
- 动画都带 `prefers-reduced-motion` 降级；没有可操作的交互，触屏和键盘不受影响。

## 注意
- 不超过 8–10 个；手机上减少数量；文字区留空。
- 示例文字、颜色和小图要按目标项目替换；装饰只放背景和角落，正文对比度保持 ≥ 4.5:1。
