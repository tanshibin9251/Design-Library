# Hap Lok Lau（香港电影酒楼）

- **适合**：酒楼 / 茶餐厅 / 烧腊店 / 宵夜 / 酒吧
- **适合站型**：booking, company, landing

## Feel
半夜，下过雨，整条街只剩一家店还亮着。话不多，有点好笑。

## 调色（角色 → 色号）
| 角色 | HEX | 用在哪 |
|---|---|---|
| Primary | `#E2311D` | 毛笔片名、分类小标 |
| Secondary | `#CFE4D7` | 白天的段落：营业时间、订位、地址 |
| Text | `#F4ECC2` | 字幕黄，黑底上的所有字 |
| Accent | `#CF2A17` | 按钮 |
| Surface | `#070909` | 底色，画面上下的黑边 |
| Border | `#3A3F38` | 分隔线 |

## 字体
| 角色 | 字体 | 字重 | 桌面字号 |
|---|---|---|---|
| 片名 | Yuji Boku | 400 | 至屏高 30% |
| 大中文 | Cactus Classical Serif | 400 | 60 至 230px |
| 字幕中文 | Chocolate Classical Sans | 400 | 30px |
| 英文、正文 | Sofia Sans Semi Condensed | 400 | 19 至 22px |
| 海报小字 | Sofia Sans Extra Condensed | 300 / 500 | 24 至 35px |

Google Fonts：Yuji Boku, Cactus Classical Serif, Chocolate Classical Sans, Sofia Sans Semi Condensed, Sofia Sans Extra Condensed

## 形状与质感
全部直角，画面到边。只有回忆里的老照片有圆角，像幻灯片。质感来自照片本身的颗粒、拖影和湿地反光。

## 构图特征（Design signature）
1. 画面上下留黑边，中文字幕在上、英文在下，永远在中间。
2. 换镜头是硬切，没有淡入，也没有滑进来。
3. 没有页首；导航是底下一条黑边，目录是从右往左读的直排。
4. 每一页是电影里不同的东西：片尾字幕、海报、通告单、倒叙、灯箱、NG。
5. 夜里黑底，白天的事情（时间、地址、订位）用薄荷绿底。

## 不要（这套最容易变普通的地方）
渐层霓虹字、发光外框、假的底片齿孔、场记板图案、淡入动画；照片调成统一橘色；英文当主角；把菜做成一格格卡片；菜名用黑体。

## 文案口吻
像侍应讲话：短，直接，偶尔损你一句。不写「正宗」「匠心」「传承」。

## Elementor 落地提示
- 全局色和字体在 Site Settings 手动设定。
- 首页短片、点菜对话、灯箱用 HTML widget 放入模板的代码；其余版面用 Container 和原生 widget。
- 照片要横的，主角不要在正中间，下方留暗的地方放字幕。
