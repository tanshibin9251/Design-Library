# Animated Illustration (scroll-triggered)（decor-illustration-motion）

- 名称：Animated Illustration (scroll-triggered) / 特制动画（插画动画）
- 分类：Page Decoration / 网页点缀（`decor`）
- 需要：纯 CSS + 少量原生 JS（IntersectionObserver），无第三方库
- 说明：A self-drawn scene that plays once when scrolled into view: items drop in, steam rises, a sparkle pops. Stops on the final frame.
- 授权：库内自有，自写，无第三方代码或素材，可用于任何项目
- 属于：必备（动效：滚动触发，播一次）（必备清单见 `CUSTOM SITE BUILDER/_studio/VISUAL-KIT.md` 第 2 节）
- 适合放在：步骤、说明区、空状态、hero 的插画

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自顶部 `:root` 变量（`--primary --secondary --text --accent --surface --border --font-heading --font-body --radius --scale --speed`），改变量就能换观感。
- **site-kit 站**：范例：recipe 的 `_design/art/step_art.py`（300 个步骤插画动画）+ `site.css`「插画动画」；滑到才播用引擎的 `fig-armed` / `is-in`。
- **Elementor**：插画用 SVG；简单进场用 Motion Effects › Entrance Animation；逐件落下这类动画放子主题 CSS + 少量 JS，作用于真实 widget 的 class。Lottie 是 Pro。
- 动画都带 `prefers-reduced-motion` 降级；没有可操作的交互，触屏和键盘不受影响。

## 注意
- 没有 JS 或不支持 IntersectionObserver 时直接显示完整画面。
- 示例文字、颜色和小图要按目标项目替换；装饰只放背景和角落，正文对比度保持 ≥ 4.5:1。
