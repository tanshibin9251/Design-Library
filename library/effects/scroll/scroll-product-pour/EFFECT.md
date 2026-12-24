# Product Pour（scroll-product-pour）

- 名称：Product Pour / 商品一路跟着滚动变化
- 分类：Scroll & Parallax（`scroll`）
- 需要：CSS + 原生 JS，无第三方库
- 说明：One glass stays on screen while the story scrolls past. Each step pours the next layer in, and scrolling back up takes it out again.
- 授权：代码自写，可用于任何客户站
- 灵感：NoirPixel Agency、Samana Studio、Vibecoder.Alagappan 的影片（2026-12-24 看过影片，只学做法，代码、文字和图片都是另外做的）

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自文件顶部 `:root` 的 CSS 变量。
- **Elementor**：贴进 **HTML widget**（或 WPCode）。
- `.pp-s` 里每个 `li` 是一步，第 2 步开始各对应一张图。图片按顺序放在 `.pp-g`，第一张是还没开始的样子。
- 液面高度写在 JS 的 `LV`（从图片上缘算的比例），倒下来的颜色写在 `COL`。换了图片要重新量。
- 不是饮料也能用：把 `COL` 那两层拿掉，新图片会从下往上盖过旧图片。
- 手机上杯子固定在上半屏，文字在下面滚。减少动态时一步换一张，不跟着手指动。没有 JS 时显示完成的那一杯和全部文字。
- 和相近效果的分别：`scroll-scene-stack` 每一段换一个场景；这个从头到尾是同一件商品，只有状态在变。

## 图片
- 杯子：本库自己渲染的四张透明底 WebP，已经放在代码里。正式使用时换成客户商品在同一个角度拍的照片。

