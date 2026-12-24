# Card to Background（carousel-card-expand）

- 名称：Card to Background / 小卡片放大成背景
- 分类：Carousels & Sliders（`carousels`）
- 需要：CSS + 原生 JS，无第三方库
- 说明：Choose a small card and its picture grows from that exact spot until it fills the section, while the title and text change over it.
- 授权：代码自写，可用于任何客户站
- 灵感：Coding Sameer、Code By Gaurav 的影片（2026-12-24 看过影片，只学做法，代码、文字和图片都是另外做的）

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自文件顶部 `:root` 的 CSS 变量。
- **Elementor**：贴进 **HTML widget**（或 WPCode）。
- 内容写在每个按钮的 `data-name`、`data-days`、`data-text`，`data-full` 是大图。
- 选中的卡片会收窄成一条，还看得到名字。卡片可以左右滑，也可以按「Previous / Next」。
- 大图还没载入时先用小图顶着，不会闪白。
- 不会自动播放。减少动态时直接换图。
- 和相近效果的分别：`carousel-snap` 只是左右滑卡片；这个会把卡片变成整个背景，适合旅游、活动和作品的首屏。

## 图片
- 照片：[Kyle Hinkson](https://unsplash.com/photos/hiker-with-poles-looks-out-over-a-rocky-mountainous-landscape-jgfcVkFXWCU)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
- 照片：[Colin Watts](https://unsplash.com/photos/a-tropical-beach-with-palm-trees-and-clear-water-slj5hTTA8uM)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
- 照片：[Ian Murray](https://unsplash.com/photos/sunlight-filtering-through-dense-green-forest-canopy-d1fCH5ngIMs)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
- 照片：[5010](https://unsplash.com/photos/traditional-japanese-room-with-tatami-mats-and-shoji-screens-dEiBSNmahgw/)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
- 照片：[ayumi kubo](https://unsplash.com/photos/a-large-fireworks-is-lit-up-the-night-sky-0Q2VaquSlZM)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
