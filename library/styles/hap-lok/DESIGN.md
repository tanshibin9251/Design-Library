# Hap Lok Lau（中餐厅圆桌）

- **适合**：中餐厅 / 酒楼 / 点心楼 / 烧腊店
- **适合站型**：company, landing

## Feel
老酒楼的一张圆桌，从正上方看下去。热闹，但摆得整齐。

## 调色（角色 → 色号）
| 角色 | HEX | 用在哪 |
|---|---|---|
| Primary | `#1F4A3F` | 六角地砖、标题、页首页尾 |
| Secondary | `#EFB9AE` | 桌布、深色底上的主按钮 |
| Text | `#2B211C` | 正文 |
| Accent | `#B5301F` | 浅色底上的主按钮、中文小标 |
| Surface | `#FBF4EC` | 页面底色 |
| Border | `#E4D4C5` | 分隔线 |

## 字体
| 角色 | 字体 | 字重 | 桌面字号 |
|---|---|---|---|
| Primary Headings | Chonburi | 400 | 76px |
| Secondary Headings | Chonburi | 400 | 44px |
| Body | Commissioner | 400 | 16.5px |
| 中文菜名 | Noto Serif SC | 700 | 随内文 |
| 招牌和页首中文 | Ma Shan Zheng | 400 | 28 至 58px |

Google Fonts：Chonburi, Commissioner, Noto Serif SC, Ma Shan Zheng

## 形状与质感
圆是主角：桌子、转盘、盘子。其他东西保持方正，圆角 6px。质感来自布的褶、玻璃边和盘子的影子，不靠渐变色块。

## 构图特征（Design signature）
1. 首屏是一张可以转的圆桌，人数一变，座位和菜一起变。
2. 木招牌从页首垂下来，压住下面的画面。
3. 所有桌子和菜都从正上方看，没有第二种视角的插画。
4. 菜单像真的菜单一样翻开。

## 不要（这套最容易变普通的地方）
红灯笼、祥云、龙凤、金色渐变；侧面拍的菜照片；把菜做成一格格白色卡片；中文菜名用黑体。

## Elementor 落地提示
- 全局色和字体在 Site Settings 手动设定。
- 圆桌、翻页菜单用 HTML widget 放入模板的代码；其余版面用 Container 和原生 widget。
- 菜的照片要统一从正上方拍，并裁成正方形。
