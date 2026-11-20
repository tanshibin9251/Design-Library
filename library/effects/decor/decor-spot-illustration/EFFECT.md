# Custom Spot Illustrations（decor-spot-illustration）

- 名称：Custom Spot Illustrations / 特制插画（点插画）
- 分类：Page Decoration / 网页点缀（`decor`）
- 需要：纯 CSS（内嵌 SVG），无第三方库
- 说明：A matching set of self-drawn flat illustrations (black outline + theme colours) on feature cards, with a small one beside the section title.
- 授权：库内自有，自写，无第三方代码或素材，可用于任何项目
- 属于：必备（特制插画一套，至少四种用法）（必备清单见 `CUSTOM SITE BUILDER/_studio/VISUAL-KIT.md` 第 2 节）
- 适合放在：功能卡片、小节标题旁、说明区、空状态

## 怎么用
- **Web（HTML / PHP）**：把 `snippet.html` 整段贴进页面。颜色、字体、圆角、字号、速度来自顶部 `:root` 变量（`--primary --secondary --text --accent --surface --border --font-heading --font-body --radius --scale --speed`），改变量就能换观感。
- **site-kit 站**：写一个生成器 `_design/art/build_art.py`，每个小图一个 SVG 函数（64×64 格子）；范例：recipe。先给用户看全部小图的预览。
- **Elementor**：SVG / PNG 上传为媒体，用 Image 或 Icon Box widget；来源记进 content/_MEDIA.md。
- 动画都带 `prefers-reduced-motion` 降级；没有可操作的交互，触屏和键盘不受影响。

## 注意
- 这里的三张只是示范画风，实际要照项目概念重画；不画已有的知名角色或商标。
- 示例文字、颜色和小图要按目标项目替换；装饰只放背景和角落，正文对比度保持 ≥ 4.5:1。
