# Wave Corner Background（decor-wave-corners）

- 名称：Wave Corner Background / 波浪背景
- 分类：Page Decoration / 网页点缀（`decor`）
- 需要：纯 CSS（内嵌 SVG），无第三方库
- 说明：Layered waves with fine parallel stripes in the top-right and bottom-left corners of a section or card.
- 授权：库内自有，自写，无第三方代码或素材，可用于任何项目
- 属于：必备之一（背景层次的装饰背景）（必备清单见 `CUSTOM SITE BUILDER/_studio/VISUAL-KIT.md` 第 2 节）
- 适合放在：页面右上角 / 左下角、白色内容卡的角落、分类页标题区

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自顶部 `:root` 变量（`--primary --secondary --text --accent --surface --border --font-heading --font-body --radius --scale --speed`），改变量就能换观感。
- **site-kit 站**：范例：`4-life/recipe` 的 `build_art.py` → `waves()`，每种页面一组颜色；CSS 放在 `main::before / ::after`。
- **Elementor**：SVG 当 Container 背景图（右上），另一张旋转 180° 的放左下；或 Shape Divider 搭配。
- 动画都带 `prefers-reduced-motion` 降级；没有可操作的交互，触屏和键盘不受影响。

## 注意
- 透明度低、只在角落；手机上可以缩小或隐藏。
- 示例文字、颜色和小图要按目标项目替换；装饰只放背景和角落，正文对比度保持 ≥ 4.5:1。
