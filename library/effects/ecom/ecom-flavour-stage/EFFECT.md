# Flavour Stage（ecom-flavour-stage）

- 名称：Flavour Stage / 整页跟着商品换色
- 分类：E-commerce（`ecom`）
- 需要：CSS + 原生 JS，无第三方库
- 说明：Pick a flavour and the whole screen follows: the new colour spreads from the option you chose, the bottle swings in, and the big word, price and facts change with it.
- 授权：代码自写，可用于任何客户站
- 灵感：SmartDuke Technologies、Ascenta、Brand Motions 的影片（2026-12-24 看过影片，只学做法，代码、文字和图片都是另外做的）

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自文件顶部 `:root` 的 CSS 变量。
- **Elementor**：贴进 **HTML widget**（或 WPCode）。
- 换颜色：每个选项的底色 `--c`、文字色 `--k`、液体色 `--l` 写在 CSS 开头的 `:has([value=…]:checked)`。第一个选项跟着 `--accent` 走。
- 换内容：写在每个 `input` 的 `data-name`、`data-word`、`data-text`、`data-price`、`data-mix`、`data-sweet`、`data-keep`。
- 选项是原生单选按钮，键盘方向键和触屏都能用。没有 JS 时颜色仍然会换，文字停在第一个。
- 减少动态时直接换颜色和内容，不播动画。
- 和相近效果的分别：`ecom-color-swatch-swap` 只换商品图；这个连整页底色、大字、价格和资料一起换，适合当首屏。

## 图片
- 瓶子：本库自己渲染的透明底 WebP，已经放在代码里。液体颜色由 `--l` 套上去，所以一张图可以换任何颜色。
- 换成客户的商品：放透明底商品图，拿掉 `<i>` 那一层；每个口味长得不一样时，在 JS 里一起换 `img` 的 `src`。

