# Background Slideshow（decor-slideshow-bg）

- 名称：Background Slideshow / 轮播图背景
- 分类：Page Decoration / 网页点缀（`decor`）
- 需要：纯 CSS（内嵌 SVG），无第三方库
- 说明：Three background slides cross-fade behind a hero with a colour overlay so the headline stays readable. Placeholders are marked 缺图.
- 授权：库内自有，自写，无第三方代码或素材，可用于任何项目
- 属于：点缀（必备清单见 `CUSTOM SITE BUILDER/_studio/VISUAL-KIT.md` 第 2 节）
- 适合放在：首页 hero、活动页（3–5 张就够）

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自顶部 `:root` 变量（`--primary --secondary --text --accent --surface --border --font-heading --font-body --radius --scale --speed`），改变量就能换观感。
- **site-kit 站**：每张 `.sl` 换成 `background:url(...) center/cover`；照片用 Unsplash / Pexels 外链，统一裁切和色调。
- **Elementor**：Container › Background › Slideshow（原生），再加 Background Overlay；手机上检查裁切。
- 动画都带 `prefers-reduced-motion` 降级；没有可操作的交互，触屏和键盘不受影响。

## 注意
- 照片要有真实来源和授权；不要放太多张，第一张要能单独成立。
- 示例文字、颜色和小图要按目标项目替换；装饰只放背景和角落，正文对比度保持 ≥ 4.5:1。
