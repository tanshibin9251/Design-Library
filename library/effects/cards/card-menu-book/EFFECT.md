# Menu Book（card-menu-book）

- 名称：Menu Book / 翻开的菜单
- 分类：Cards（`cards`）
- 需要：CSS + 原生 JS，无第三方库
- 说明：A menu that opens like a book. Click a page to turn it, or jump straight to a section; every page is real text.
- 授权：代码自写，可用于任何客户站
- 灵感：Vibecoder.Alagappan 的中餐厅影片（2026-12-24 看过影片，只学做法，代码、文字和图片都是另外做的）

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自文件顶部 `:root` 的 CSS 变量。
- **Elementor**：贴进 **HTML widget**（或 WPCode）。
- 每个 `.mb-p` 是一页，总页数要是双数。有 `data-tab` 的页会出现在下面的按钮。`cv` 是封面和封底。
- 封面颜色跟着 `--primary`。
- 点书页会翻，点下面的分类会直接翻到那里，键盘左右键也能翻。
- 手机上一次看一页。减少动态时直接换页。没有 JS 时每一页排开，全部看得到。
- 菜单是文字，搜索引擎和读屏软件都读得到。
- 和相近效果的分别：`card-flip` 是一张卡片翻面；这个是有很多页的一本，能装下整份菜单。

## 图片
- 照片：[Sweet Life](https://unsplash.com/photos/a-woman-is-cooking-vegetables-dQZCfPMrQwE)，Unsplash License，直接连到 Unsplash。正式使用时换成客户的照片。
