# Auberge Noir（高端餐饮，黑房间一盏灯）

- **适合**：高端餐厅 / 无菜单料理 / 私厨 / 酒吧餐厅
- **适合站型**：booking, company

## Feel
走进一间关了灯的餐厅，只有自己那张桌子是亮的。安静，但说话有人味。

## 调色（角色 → 色号）
| 角色 | HEX | 用在哪 |
|---|---|---|
| Primary | `#090A0A` | 黑房间：页首、页尾、照片区 |
| Secondary | `#B9CB3C` | 圆叶当归油的绿：菜园、礼券、找到我们 |
| Text | `#1A1C1B` | 正文，也是版画的墨色 |
| Accent | `#97123F` | 洛神花的红：主按钮、常见问题 |
| Surface | `#EEF0F2` | 灯下的白桌布 |
| Border | `#C9CDD1` | 分隔线 |
| 标签纸 | `#EFC03C` `#E7B8B4` `#B4234F` `#D8D2C5` `#B9C5C9` | 只用在自制食品的标签和礼券 |

菜名的颜色从那道菜的照片里取，不另外发明。

## 字体
| 角色 | 字体 | 字重 | 桌面字号 |
|---|---|---|---|
| Primary Headings | Sorts Mill Goudy | 400 | 96px |
| Secondary Headings | Sorts Mill Goudy | 400 | 62px |
| 菜名、价钱、时间 | Sorts Mill Goudy（时间用斜体） | 400 | 19 至 38px |
| Body | Ysabeau Office | 400 | 19px |

Google Fonts：Sorts Mill Goudy（正体和斜体都有）, Ysabeau Office
**中文内容必须加中文 fallback**：标题配 `Noto Serif SC`，正文配 `Noto Sans SC`。中文不要用斜体。

## 形状与质感
直角，没有卡片，没有阴影框。黑和白整块交替，白色区块像一张桌布的边。盘子直接放在桌布上，影子是照片里原本的影子。插画只用同一本 1904 年图鉴的木刻版画，单色黑墨，可以放大到出血。

## 构图特征（Design signature）
1. 店名的 O 是一张被灯照亮的桌子；404 的 0 和礼券上的小标志用同一个做法。
2. 菜按上菜时间排列，一道大、一道小，不做成格子。
3. 订位是在平面图上点亮一张桌子。
4. 箭头是一支叉子，全站只用这一个。
5. 页尾上面站着一排菜园里的菜。

## 不要（这套最容易变普通的地方）
黑底加金线；Playfair 或 Cormorant 这类常见的高级感字体；把菜放进圆角卡片；另外画一套扁平图标或插画混进来；用别家餐厅的门面、招牌或菜单当照片；「极致味蕾之旅」这类空话。

## Elementor 落地提示
- 全局色和字体在 Site Settings 手动设定。
- 首页店名、平面图选桌、礼券用 HTML widget 放入模板的代码；其余版面用 Container 和原生 widget。
- 去背的菜照片设 Blend Mode 为 Multiply，外层 Container 要有桌布底色，否则会看到白框。
