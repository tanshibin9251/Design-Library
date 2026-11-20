# Fluid Blob Background（decor-fluid-blobs）

- 名称：Fluid Blob Background / 流体背景
- 分类：Page Decoration / 网页点缀（`decor`）
- 需要：纯 CSS（内嵌 SVG），无第三方库
- 说明：Soft organic blobs in two corners, slowly turning behind the content.
- 授权：库内自有，自写，无第三方代码或素材，可用于任何项目
- 属于：必备之一（背景层次的装饰背景，可与波浪 / 线描 / 图案四选一）（必备清单见 `CUSTOM SITE BUILDER/_studio/VISUAL-KIT.md` 第 2 节）
- 适合放在：首页 hero 角落、CTA、产品图或人物背后

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自顶部 `:root` 变量（`--primary --secondary --text --accent --surface --border --font-heading --font-body --radius --scale --speed`），改变量就能换观感。
- **site-kit 站**：SVG 写进生成器（`_design/art/`），用 `::before` / `::after` 放在区块角落；颜色用品牌色。
- **Elementor**：把 SVG 上传为媒体，设为 Container 背景图（位置右上 / 左下，不重复）；或在子主题 CSS 里给该 Container 的 class 加 `::before`。
- 动画都带 `prefers-reduced-motion` 降级；没有可操作的交互，触屏和键盘不受影响。

## 注意
- 旋转动画很慢、只在背景；字一定压在纯色或浅色上。
- 示例文字、颜色和小图要按目标项目替换；装饰只放背景和角落，正文对比度保持 ≥ 4.5:1。
