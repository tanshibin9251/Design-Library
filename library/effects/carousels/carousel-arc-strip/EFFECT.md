# Curved Wall（carousel-arc-strip）

- 名称：Curved Wall / 弧形图片带
- 分类：Carousels & Sliders（`carousels`）
- 需要：CSS + 原生 JS，无第三方库
- 说明：Pictures hang on the inside of a curved wall. Drag it, flick it, or use the arrow keys, and the caption follows the picture in the middle.
- 授权：代码自写，可用于任何客户站
- 灵感：Vibecoder.Alagappan 的影片（2026-12-24 看过影片，只学做法，代码、文字和图片都是另外做的）

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自文件顶部 `:root` 的 CSS 变量。
- **Elementor**：贴进 **HTML widget**（或 WPCode）。
- 照片和说明写成一般的 `figure`，张数不限，建议 6 张以上。JS 会把它们排成弧形，头尾相接。
- 弯曲程度改 JS 的 `STEP`，数字越大越弯。
- 可以拖、甩、按键盘方向键或按按钮。上下滑动仍然是滚网页。
- 减少动态时没有惯性，一次换一张。没有 JS 时是一排可以左右滑的照片。
- 和相近效果的分别：`carousel-snap` 是平的；这个有立体的弧度，两边的照片比较大。

## 图片
- 照片：[Khanh Do](https://unsplash.com/photos/assortment-of-handmade-ceramic-bowls-and-dishes-on-shelves-1FPwnKpLeOE)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
- 照片：[Dimaz Fakhruddin](https://unsplash.com/photos/a-row-of-blue-towels-hanging-from-a-clothes-line-Pz8O67wagn0)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
- 照片：[Harman Tatla](https://unsplash.com/photos/barista-prepares-coffee-with-siphon-brewer-in-cafe-EPNMqEzb7AY)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
- 照片：[5010](https://unsplash.com/photos/traditional-japanese-room-with-tatami-mats-and-shoji-screens-dEiBSNmahgw/)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
- 照片：[Filipe Nobre](https://unsplash.com/photos/museum-exhibition-with-sculpture-and-artwork-on-walls-A7stKKNY1GQ)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
- 照片：[Dmitry Spravko](https://unsplash.com/photos/a-vinyl-record-spinning-on-a-turntable-in-low-light-DIGeBP4UEVk/)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
- 照片：[Clay Banks](https://unsplash.com/photos/wooden-dining-table-and-chairs-in-sunlit-room-bcaFHquzu3M)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
- 照片：[Ian Murray](https://unsplash.com/photos/sunlight-filtering-through-dense-green-forest-canopy-d1fCH5ngIMs)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
