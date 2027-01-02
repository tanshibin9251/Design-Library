# Design Library 上传记录（流水账）

## 2027-01-02 · 重做模板：cafe-bakery、kissa-showa；sejuk 换成 velvet-churn

- 先在 Figma 定稿，再写成网页。Crumb & Co 16 页减到 6 页，Kissa Maruyo 14 页减到 7 页，两套网址没变。Sejuk 整套拿掉，换成高级冰淇淋店 Velvet Churn（`/food/velvet-churn`，7 页）。`/food/sejuk` 推送后打不开；删掉的内页旧链接也一样。旧版在推送前的提交里有。
- 会动的部分：Crumb 面包预订（加减数量、取货时间、袋子数目跨页），Kissa 日文／英文标题切换，Velvet 自己装一盒。表单只是示范，什么都不寄出。
- 26 张照片（Unsplash，逐张记来源和原图尺寸，每张不到 300 KB）。Kissa 门面照片的招牌改成「まるよ」。店名、地址、价钱、文章都是虚构示范。
- 缩略图、整页长图、首页作品墙的手机图一起换。`tools/check/acts/` 加三份操作测试；`tools/check/site.mjs` 里写死的旧页面改成 `cafe-bakery/diary`。
- 验证：三套模板检查错误 0（操作测试在 390、1440px 和库的预览通过）；全站操作测试、模板升级、收藏状态测试通过。没有试：Safari、Firefox、真手机、Elementor 包导入；店名没查商标。

## 2027-01-02 · 重做模板：restaurant-warm（Kopi & Kaya 改成 Ban Hock 万福茶室）

- 先在 Figma 定稿，再写成网页。旧的 20 页和旧图换掉，现在 15 页；网址 `/food/restaurant-warm` 没变。需要旧版时，在提交 `3ea381a` 里有完整的一份。
- 首页是老茶室门面：金字招牌、红白布篷、瓷砖墙上的八道菜。咖啡页点选后直接显示怎样开口叫和价钱，可以加成一张单；八张剪报各有自己的文章，能分类；订位、今天的营业时间、手机菜单都会动。
- 首页首屏两张照片换成本地茶室的（AugustMan Malaysia、The Food Bunny），两张都没查到授权。每张图的来源写在 `images.json`；CC BY 的三张在页尾署名。
- 设计说明、缩略图、整页长图一起换，旧的 faq 区块图拿掉。
- `tools/check/acts/restaurant-warm.mjs` 是新的操作测试；`tools/check/site.mjs` 和 `tools/test_template_upgrades.py` 里写死旧页面的检查改成新的。
- 验证：下载包 30 页没有错误和死链接；操作测试在 390、1440px 和库的预览通过；没有脚本、减少动画都查过；390、768px 没有横向溢出；模板升级、收藏状态、全站操作测试通过。没有试：Safari、Firefox、真手机、Elementor 包导入；店名没查商标。
- 使用者确认后推送到 main。未运行 FTP、deploy.py 或 --mark-uploaded。

## 2027-01-02 · fine-dining：补齐其余八篇文章

- 原来九张卡片都打开大蒜那一篇，现在各开各的；页面从 9 页变 17 页。大蒜那篇的日期从 2027 年 5 月改成 2026 年 12 月 26 日。
- 八篇写法不同（问答、表格、日记、食谱、故事）。人物、日期、店里的事都是虚构示范，食谱没有试做过。
- 新增三张 Unsplash 照片，作者名没查到。
- 验证：模板检查错误 0；手机 390、768px 17 页通过；模板升级、收藏状态、全站操作测试通过。

## 2027-01-02 · 重做模板：fine-dining（Auberge Noir，雾里的山中旅店）

- 先在 Figma 定稿，再写成网页。旧的 21 页和 65 张图全部换掉，现在 9 页；网址 `/food/fine-dining` 没变。需要旧版时，在提交 `9bfef2c` 里有完整的一份。
- 五间房先听声音再选；不吃的点一下，菜单当场换菜；月历、人数、房间自动加总；十二张椅子的座位表。
- 风格从「深色有气氛」改到「高级优雅」。设计说明、缩略图、整页长图一起换，旧的 faq 和 team 区块图拿掉。
- 40 张照片（Unsplash，作者名没查到，来源逐张记）；5 段录音（Freesound，CC0）。每个文件不到 300 KB。
- `tools/check/chrome.mjs` 加了两个启动选项，让检查时的脚本点击也能播声音（静音）。新增 `tools/check/acts/fine-dining.mjs`。
- 验证：下载包 18 页没有错误和死链接；操作测试在 390、1440px 和库的预览全部通过；没有脚本、减少动画都查过；五段声音用真实鼠标点击播得出来；模板升级、收藏状态、全站操作测试通过。没有试：人耳听声音、Safari、真手机、Elementor 包导入。
- 使用者确认后推送到 main。未运行 FTP、deploy.py 或 --mark-uploaded。

## 2027-01-01 · 网站界面重做

- 照 Figma 定稿重做首页、Websites、Parts、Assets、My projects、打开模板、客户页和使用说明；全英文，新 logo、配色和字体。
- 改了 `build/src/`（app.js、app.css、guide.html、library-state.js、新的 img/）、`build/build.py`、`build/ui_icons.py`。客户分类从 16 组并成 8 组（`library/taxonomy.json`）。模板、效果和素材内容没有改。
- 旧网址、旧项目和旧备份照样能用。项目多了「客户选了哪一套」和单个区块。
- 检查工具 `tools/check/site.mjs`、`tools/test_library_state.cjs` 跟着更新。
- 没有查的：Safari、Firefox、真手机、logo 有没有跟别人的商标相似。
- 使用者确认后推送到 main。未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-31 · 新增模板：seven-seats（七席：七种颜色的寿司吧台）

- 6 页，繁体中文，先在 Figma 定稿再写成网页。`order.json` 构建后共 81 套，删掉旧的之后 80 套。
- 首页七条鱼的颜色，点一条打开那一贯；点掉不能吃的就换别的；五个星期的日历直接看到每一场剩哪几个位；留位单当场写好，换页还记得。
- 45 张图，每张不到 300 KB，来源逐张写在 `images.json`，全部没有查到授权。
- 验证：下载包 12 页没有错误和死链接；操作测试在 390、1440px 和库的预览全部通过；没有脚本、减少动画都查过；深夜、星期一、元旦、月底的日子都对；全站操作测试、81 套手机检查、模板升级和收藏状态通过。Elementor 包没有真的导入，Safari 和真手机没有试。
- 使用者决定删掉旧的 `nana-omakase`（全白、一次只上一道那套，14 页）：模板、设计说明、预览图、操作测试和登记都移除。需要找回时，在提交 `7c861b8` 里有完整的一份。
- 使用者确认后推送到 main。未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-30 · 修好 Hostinger 部署超时

- 原因：12 月 25 日 08:00 起，Hostinger 下载 deploy 分支超过约 4 分钟就中断，线上一直停在旧版。
- 公开输出不再放 240 个 ZIP（326 MB），404 MB → 137 MB；网站的下载按钮在浏览器里现打包，不受影响。catalog 和 API 索引里的 ZIP 网址一起拿掉。
- deploy 分支改成只留最新一个提交，每次强制替换；main 和它的历史不动。输出有 ZIP 或超过 300 MB，构建就会停下来。
- 检查工具和拍图工具改成自己现做下载包。
- 验证：发布工具、模板升级、收藏状态、whole-fish 完整检查、80 套手机检查、全站操作测试（含下载）全部通过。
- 使用者确认后推送到 main。未运行手动 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-30 · 新增模板：whole-fish（潮水海鲜：一条鱼的吃法）

- 6 页，繁体中文，先在 Figma 定稿再写成网页。`order.json` 排在 air-pasang 后面，构建后共 81 套，删掉旧的之后 80 套。
- 首页点鱼身上的部位看煮法和价钱；八种鱼照长短挂着；蒸鱼分钟会跟重量重算；订位单当场算钱；1901 年地图上点出发地换路线。
- 44 张图，约 8 MB，最大不到 300 KB，来源逐张写在 `images.json`。5 张菜的照片没有查到授权；CC BY 的照片页脚有署名，必须保留。
- 验证：下载包 12 页没有错误和死链接；操作测试在 390、1440px 和库的预览全部通过；没有脚本、减少动画都看过；全站手机检查、模板升级、收藏状态和全站操作测试通过。Elementor 包没有真的导入。
- 使用者决定删掉旧的 `air-pasang`（荧光价钱纸那套，14 页）：模板、设计说明、预览图和登记都移除。需要找回时，在提交 `e2536a7` 里有完整的一份。
- 使用者确认后推送到 main。未运行手动 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-30 · 删除两套模板：bibik-lian、fei-chang

- 使用者决定删掉娘惹花砖餐馆和年轻人火锅。模板、设计说明、预览图和登记都移除，模板 81 → 79。
- 需要找回时，在提交 `20c2ad9` 里有完整的一份。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-29 · 五套新餐厅模板（随同日的提交推送到 main）

- 新增五套，各有自己的设计，`order.json` 排在 air-pasang 后面，模板 76 → 81：
  - `nana-omakase` 七席寿司吧台（14 页）：全白、一条横线、一次只上一道；换掉不能吃的、选座位。
  - `bibik-lian` 娘惹花砖（14 页）：排屋门面，每道菜的照片折成一块花砖，点菜就铺成地板；糕点盒、长桌、自己折砖。
  - `fei-chang` 沸场火锅（15 页，简体中文）：演唱会海报大字；点名字下锅、鸳鸯锅、倒数、调酱、拆账、入场券。
  - `chez-odile` 欧洲小酒馆（14 页）：纸桌布上手写，用 1868 年食谱的版画；点菜配酒、账单、周日长桌。
  - `sejuk` 冰淇淋（14 页）：一支七球大甜筒，整站颜色跟着口味变；叠甜筒、漂浮、蛋糕、外带桶。
- 每套有 `TEMPLATE.md`（换成客户资料的步骤）和 `library/styles/<slug>/DESIGN.md`。
- 照片存在库里，逐张记在 `images.json`：nana 12 张（0.9 MB）、bibik 30 张（2.3 MB，含 CC BY 2.0，必须保留页脚署名）、fei-chang 24 张（3.0 MB，最大 289 KB）、chez-odile 32 张（2.7 MB，公共领域版画，Wellcome Collection）、sejuk 30 张（2.1 MB）。Pexels 的 17628614、20036099、20036100、6426068 查不到摄影师名字，页脚写照片编号和链接。
- 其他：`tools/test_template_upgrades.py` 的来源清单加上 Wellcome Collection（只收公共领域）；`library/runtime/live-map.json` 加了五行空的，不加通用动效。
- 验证：每套在 390、834 和 1440px 看过；320 到 1920px 量过没有横向溢出；文字对比和按钮大小量过；操作测试在 390 和 1440px 全部通过（17、31、42、40、44 项），同一批测试也在库的预览里跑过；没有脚本和减少动画的版本看过；HTML 和 PHP 版共 142 页实际跑过，没有错误和死链接；Elementor 包没有真的导入 Elementor；全站 81 套首页的手机检查、收藏状态、模板升级、发布工具和全站操作测试通过；公开输出 2,280 个文件、243 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。店名、价钱、故事和地址都是编的。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-29 · 新模板 air-pasang 潮水海鮮（随同日的提交推送到 main）

- 新增：`library/templates/air-pasang/`（14 页）、`library/styles/air-pasang/DESIGN.md`、7 张 AVIF 和 1 张 JPG 缩略图。`order.json` 排在 hap-lok 后面。模板 75 → 76。用法和换成客户资料的步骤见该模板的 `TEMPLATE.md`。
  - 一面荧光价钱纸：点一条鱼就过秤、选煮法、算钱、写上单；另有潮水船期、认鱼的尺、拆蟹、头家按预算配一席、码头平面图选桌。
- 照片存在库里：35 张（5.9 MB，最大 267 KB），出自 29 张照片，来自 Wikimedia Commons、rawpixel 和 Pexels，逐张记在 `images.json`；CC BY 的照片必须保留页脚署名。九样海鲜去了背景，市场那张的两块价钱牌重新写过字。
- 其他：`tools/test_template_upgrades.py` 的授权清单加上 CC BY 3.0 和 rawpixel（只收 CC0）；`library/runtime/live-map.json` 加了空的一行，不加通用动效。
- 验证：14 页在 390、834 和 1440px 逐页看过；320 到 2560px 没有横向溢出；文字对比和按钮大小量过；过秤、写单、配席、选桌、拆蟹、潮水在 390、834 和 1440px 点过；配席的 2 到 30 人、每人 30 到 200 都没有超出预算；没有脚本和减少动画的版本看过；库里的预览点过；HTML 和 PHP 版共 28 页实际跑过，没有错误和死链接；Elementor 包没有真的导入 Elementor；全站 76 套首页的手机检查、收藏状态、模板升级、发布工具和全站操作测试通过；公开输出 2,090 个文件、228 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。价钱、船期、潮水时间和店名都是编的。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-29 · 合乐楼重做成香港电影（随同日的提交推送到 main）

- 重做：`hap-lok` 整套换新，仍是 12 页，页面网址、模板 id 和公开网址都不变，`library/styles/hap-lok/DESIGN.md` 和 `TEMPLATE.md` 一起重写。背景从吉隆坡改到香港油麻地，价钱用港币，文字是繁体中文加英文。
  - 首页是一部滚动的短片；菜单是片尾字幕；开枱是和侍应对话点菜；套餐是四张电影海报；烧味是会灭灯的灯箱；订位是通告单；舊事从黑白放大到彩色；地址是带时间码的五个镜头；404 是 NG。
- 照片存在库里：57 张（40 张加 17 张手机版，8.5 MB，最大 274 KB），出自 39 张 Pexels 照片、28 位作者，没有一张和其他模板重复，逐张记在 `images.json`，页脚有署名。窗户那张抹掉了别家店的字。
- 其他：不加通用动效（`library/runtime/live-map.json` 加了空的一行）。`tools/gen_page_images.mjs` 拍长图和区块图时先藏起贴底的横条；封面和手机画面不受影响，其他模板的图没有重拍。
- 备份：`CUSTOM SITE BUILDER/.workflow-backups/design-library/2026-12-29-hap-lok/`（模板、设计说明、live-map）。
- 验证：12 页在 390 和 1440px 逐页看过；320 到 2560px 没有横向溢出和坏图；文字对比和按钮大小量过（压在照片上的字用眼睛看）；点菜、落单纸、套餐、包厅、灯箱、订位提醒在 390 和 1440px 点过；系统设为减少动画的版本看过；库里的预览点过；HTML 和 PHP 版共 24 页实际跑过，没有错误和死链接；Elementor 包没有真的导入 Elementor；全站 75 套首页的手机检查、收藏状态、模板升级、发布工具和全站操作测试通过；公开输出 2,041 个文件、225 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。菜价、故事和店名都是编的。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-25 · 和食ノート、烘焙甜点重做（随同日的提交推送到 main）

- 重做：两套整套换新，各按自己的内容设计，模板 id 和公开网址不变，两份 `library/styles/<slug>/DESIGN.md` 和 `TEMPLATE.md` 一起重写。
  - `washoku-note` → 和食ノート，10 页变 13 页：日本家常菜按比例记（八份出汁、一份味醂、一份酱油），每道菜是一面按比例分色的旗。
  - `sugar-and-crumb` → Sugar & Crumb，10 页变 12 页：碗不离秤，大转盘秤告诉你下一样加到多少克；还有换烤模、杯换克、七个失败蛋糕的切面。
- 新页面：washoku-note 的 ratios、dinner、contact；sugar-and-crumb 的 weigh、contact。旧页面一页都没有拿掉。
- 照片存在库里：washoku-note 34 张（4.9 MB，最大 276 KB），来自 Pexels 和 Wikimedia Commons，其中 CC BY 的照片必须保留页脚署名；sugar-and-crumb 25 张（3.4 MB，最大 245 KB），全部来自 Pexels。没有一张和其他模板重复，逐张记在 `images.json`。
- 其他：两套都不再自动加通用动效（`library/runtime/live-map.json`），也从 `library/photography/placements.json` 拿掉。
- 备份：`CUSTOM SITE BUILDER/.workflow-backups/design-library/2026-12-25-{washoku-note,sugar-and-crumb}/`（改之前共 36 个文件）。
- 验证：25 页在 390 和 1440px 逐页看过，主要页面加看 834 和 1920px；360 到 1920px 没有横向溢出和坏图；文字对比和按钮大小量过（压在照片上的白字用眼睛看，并把照片调暗）；两套的互动在 390 和 1440px 点过；库里的预览点过；HTML 和 PHP 版共 50 页实际跑过，没有错误和死链接；Elementor 包只检查了文件和照片齐全，没有真的导入 Elementor；全站 75 套首页的手机检查、收藏状态、模板升级、发布工具和全站操作测试通过；公开输出 1,984 个文件、225 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。食谱的分量和时间是为示范写的，没有真的做过。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-25 · 家常餐桌、家常中餐重做（随同日的提交推送到 main）

- 重做：两套整套换新，各按自己的内容设计，模板 id 和公开网址不变，两份 `library/styles/<slug>/DESIGN.md` 和 `TEMPLATE.md` 一起重写。
  - `daily-table` → Daily Table，10 页变 13 页：整个网站是一张一周晚餐的大表，换掉一道菜，购物清单马上重算；番茄红的箭头说明哪天的剩菜交给哪天。
  - `wok-and-steam` → Wok & Steam，10 页变 13 页：白瓷砖厨房墙，炒、蒸等八个字用瓷砖拼成；二十道菜各画成一条火焰，带秒表；掷出两菜一汤并排好一整晚。
- 新页面：daily-table 的 weeks、leftovers、contact；wok-and-steam 的 steam、wok、contact。旧页面一页都没有拿掉。
- 照片存在库里：daily-table 46 张图（出自 33 张照片），wok-and-steam 61 张图（出自 41 张照片）加 3 张自己做的图；每道菜用同一张照片裁成两种形状。共约 13 MB，最大 279 KB，没有一张和其他模板重复。照片来自 Pexels 和 Unsplash（免费商用授权），逐张记在 `images.json`，页脚有署名。
- 其他：两套都不再自动加通用动效（`library/runtime/live-map.json`），也从 `library/photography/placements.json` 拿掉。`images.json` 新增 `made` 一栏，登记自己做的图；`tools/test_template_upgrades.py` 和 `library/FORMAT.md` 一起更新，没有登记的图仍然会报错。`docs/TEMPLATE_UPGRADE_STATUS.md` 开头的说明更新到现在的 75 套。
- 备份：`CUSTOM SITE BUILDER/.workflow-backups/design-library/2026-12-24-{daily-table,wok-and-steam}/`（改之前共 36 个文件）。
- 验证：26 页在 390、834、1440px 逐页看过，主要页面加看 1920px；360 到 1920px 没有横向溢出和坏图；文字对比和按钮大小逐页量过；两套的互动在 390 和 1440px 点过；库里的预览 26 页点过；HTML 和 PHP 版共 52 页实际跑过，没有错误和死链接；Elementor 包只检查了文件和照片齐全，没有真的导入 Elementor；全站 75 套首页的手机检查、收藏状态、模板升级、发布工具和全站操作测试通过；公开输出 1,923 个文件、225 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。食谱的分量和时间是为示范写的，没有真的煮过。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-24 · 阳光餐厅、绿野农场、面包咖啡馆、喫茶まるよ重做（随同日的提交推送到 main）

- 重做：四套整套换新，模板 id 和公开网址不变，四份 `library/styles/<slug>/DESIGN.md` 和 `TEMPLATE.md` 一起重写。
  - `retro-diner` → Sunny's Diner，24 页变 16 页：点餐会用老餐馆的行话写进点餐单，还有一张可以玩的垫纸。
  - `green-acre` → Green Acre，26 页变 19 页：自己装一箱当季蔬菜、十二个月的采收日历、按邮编查送货。
  - `cafe-bakery` → Crumb & Co，10 页变 16 页：拉刀切面包、烤盘跟着时间卖空、每星期留面包、多人订餐算价。
  - `kissa-showa` → Kissa Maruyo，11 页变 14 页：橱窗点餐、撕日历、纸条菜单、三分钟虹吸咖啡、印自己的火柴盒。
- 拿掉的旧页面：retro-diner 的 blog、gallery、post、project、projects、service、services、team、testimonials；green-acre 的 gallery、project、projects、service、services、team、testimonials；cafe-bakery 的 bakes、order、story、visit；kissa-showa 的 gallery。旧的分页链接会打开该模板的首页。
- 照片存在库里：四套的 `img/` 共 202 张 WebP，约 30 MB，最大 279 KB，没有一张和其他模板重复。来自 Pexels 和 Unsplash（免费商用授权），逐张记在 `images.json`，页脚有署名。部分照片去背、裁切或做成单色网点。
- 其他：四套都不再自动加通用动效（`library/runtime/live-map.json`）；`library/photography/placements.json`、`remote.json`，`tools/apply_template_photography.py`、`template_inventory.py`、`test_template_upgrades.py` 和 `build/template_enhance.py` 里针对旧版的写法一起拿掉或更新。
- 备份：`CUSTOM SITE BUILDER/.workflow-backups/design-library/2026-12-24-{retro-diner,green-acre,cafe-bakery,kissa-showa}/`（改之前共 103 个文件）。
- 验证：65 页在 390、834、1440px 逐页看过，没有横向溢出和坏图；文字对比和按钮大小逐页量过；各套的互动在 360、390 和 1440px 点过；库里的预览 65 页和购物车点过（顺手修了绿野农场配菜箱在预览里不能用）；HTML 和 PHP 版共 130 页实际跑过，没有错误和死链接；Elementor 包只检查了文件和照片齐全，没有真的导入 Elementor；全站 75 套首页的手机检查、收藏状态、模板升级、发布工具和全站操作测试通过；公开输出 1,811 个文件、225 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-24 · 温暖餐饮模板重做（随同日的提交推送到 main）

- 重做：`library/templates/restaurant-warm/` 整套换新，做成马来西亚老咖啡店，示范名改为 Kopi & Kaya，模板 id 和公开网址不变。现在 20 页：首页、菜单、点 kopi、订位、包场外烩、外带、单品、购物车、付款（选取餐时间）、kopi 卡、故事、店里的一天、找我们、文章列表、文章、常见问题、招聘、隐私、404、即将开张。旧的通用页拿掉。`library/styles/restaurant-warm/DESIGN.md` 一起重写。
- 功能：自己配椰浆饭（保留原本「自己配饭」的做法）、点 kopi（选了会换杯子、价钱和叫法）、外带分类、包场算价、桌位选择、kopi 卡选花纹和颜色。表格都是示范，不会真的送出，也没有信用卡栏位。
- 照片存在库里：模板的 `img/` 共 83 张 WebP，约 10 MB，最大 284 KB，没有一张和其他模板重复。HTML、PHP、Elementor 下载包会带上照片。
- 来源：照片来自 Pexels 和 Unsplash（各自的免费商用授权），花纹来自 Owen Jones 1867 年的图案书，公有领域。逐张记在 `images.json`，页脚也有署名。照片有裁切、去背和调色；椰浆饭那盘是用几张照片拼成的。
- 其他：`restaurant-warm` 不再自动加通用动效（`library/runtime/live-map.json`），也从 `library/photography/placements.json` 和 `tools/template_inventory.py` 的旧备注拿掉。`tools/test_template_upgrades.py` 现在接受存在库里的 Pexels 和 Unsplash 照片，并检查大小和尺寸。
- 备份：`CUSTOM SITE BUILDER/.workflow-backups/design-library/2026-12-24-restaurant-warm/`（改之前的 36 个文件）。
- 验证：20 页在 390、834、1440px 逐页看过，首页、菜单、kopi 卡加看 360px，没有横向溢出和坏图；文字对比和按钮大小逐页量过；配饭、点 kopi、外带、购物车、取餐时间、订位、包场算价、文章在 390 和 1440px 点过；库里的预览 20 页和购物车点过；HTML 和 PHP 版共 40 页实际跑过，没有错误和死链接；Elementor 包只检查了文件和照片齐全，没有真的导入 Elementor；收藏状态、模板升级、发布工具和全站操作测试通过；公开输出 1,611 个文件、225 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-24 · 高端餐饮模板重做（随同日的提交推送到 main）

- 重做：`library/templates/fine-dining/` 整套换新，名称从旧的示范名改为 Auberge Noir，模板 id 和公开网址不变。26 页变 21 页：拿掉 `services`、`service`、`testimonials`、`projects`、`project` 五个通用页，其余页面全部重写。`library/styles/fine-dining/DESIGN.md` 一起重写。
- 照片改为存在库里：模板的 `img/` 共 65 张 WebP，约 4.6 MB，最大 267 KB，没有一张和其他模板重复。HTML 写 `{{img:文件名}}`，规则见 `library/FORMAT.md`。HTML、PHP、Elementor 下载包会带上照片，JSON 用完整网址。
- 来源：照片是 City Foodsters 拍的，来自 Wikimedia Commons，CC BY 2.0，需要署名；版画来自 1904 年的 Vilmorin-Andrieux 图鉴，公有领域。逐张记在 `images.json`，页脚也有署名。
- 共用脚本修了两个旧问题：直接打开付款页时商品名前面会变成「1 × 1 ×」（`template-commerce.js`）；在库的预览里按「加入购物车」不会增加数量（`preview.js` 和 `template-commerce.js`，影响所有带购物车的模板）。
- 其他：`fine-dining` 不再自动加通用动效（`live-map.json`），也从 `library/photography/placements.json` 拿掉，免得旧工具把旧照片放回去。
- 备份：`CUSTOM SITE BUILDER/.workflow-backups/design-library/2026-12-24-fine-dining/`（改之前的 50 个文件）。
- 验证：21 页在 390、834、1440px 逐页看过，部分页面加看 1024px，全部没有横向溢出和坏图；文章、商品、礼券、购物车、订位、菜单、酒单、照片放大和开灯在 390 和 1440px 点过；PHP 版 21 页实际跑过；Elementor 包和 AI 工具只检查了文件和照片齐全，没有真的导入 Elementor；19 套有同类按钮的模板在预览里加入购物车都正常；收藏状态、模板升级、发布工具和全站操作测试通过；公开输出 1,529 个文件、225 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-24 · 行业、风格、网站类型重新分类（随同日的提交推送到 main）

- 规则：75 套模板每套只填一个行业、一种风格、一个类型，三组数字各自加起来都是 75。行业组 16 个（`taxonomy.json` 的 `client_groups`），风格 11 种，类型 7 种。「网店」从行业移到类型。
- 把关：`dlib.category_errors()` 在 build、`ingest_template.py` 和测试里检查，多填或漏填会停下。
- 旧网址：`g=shop`、合并掉的风格 id、没有模板在用的行业 id 都会转到新分类。模板的公开网址和下载路径没有变。
- 预览动效：分类改了会影响自动挑的动效，37 套固定写进 `runtime/live-map.json`，画面和原来一样。
- 备份：`CUSTOM SITE BUILDER/.workflow-backups/design-library/2026-12-24-one-category/`（改之前的 87 个文件）。
- 验证：三组加总、选行业后的连带数字、区块页和首页数字、旧链接、搜索、全站操作测试和六种宽度通过；收藏状态、模板升级、发布工具测试通过；公开输出 1,464 个文件、225 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-24 · 删除三套模板（随同日的提交推送到 main）

- 删除（使用者点名）：`grownotic` 成长轨道、`lens-light` 镜头与光、`job-atlas` 职业图鉴，连同缩略图、排序、照片配置和缩略图索引。模板 78 → 75。旧网址会显示「已经不在库里」。
- 保留：`library/styles/job-atlas/DESIGN.md`，因为 `3-work/career/CLAUDE.md` 要求先读它；素材 `grownotic-logo` 是另一项，没有动。
- 跟着改：首页「联系和预约」的示范图从 grownotic 换成 blue-hour；folio-portfolio 的 DESIGN.md 拿掉对 lens-light 的引用。
- 备份：`CUSTOM SITE BUILDER/.workflow-backups/design-library/2026-12-24-remove-three/`（86 个文件，删除前逐个比对过；`deleted.txt` 是 79 个已删文件的清单）。
- 验证：旧链接、含已删模板的旧收藏、搜索、全站操作测试和六种宽度通过；收藏状态、模板升级、发布工具测试通过；公开输出 1,464 个文件、225 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-24 · 新模板 hap-lok 合乐楼（随同日的提交推送到 main）

- 新增：`library/templates/hap-lok/`（12 页）、`library/styles/hap-lok/DESIGN.md`、7 张 AVIF 和 1 张 JPG 缩略图。`order.json` 排在 fine-dining 后面。模板 77 → 78。用法和换成客户资料的步骤见该模板的 `TEMPLATE.md`。
- 图片：桌布、玻璃转盘、碗筷是自己渲染的小图；菜和店面照片直接连 Unsplash，出处写在 `images.json` 和页脚。店面照片已裁掉原店招牌。
- 验证：人数、加减菜、筛选、清空、拖转、方向键、翻页菜单（12 种窗口大小）、各页带着同一桌菜、减少动态、关闭 JS、照片加载失败、换颜色；390 / 768 / 834 / 1440px 全部页面无横向溢出；全站操作测试、模板升级、收藏状态、发布工具测试通过；公开输出 1,499 个文件、234 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。
- 未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-24 · 六个新效果（和下面三条一起推送 main）

- 新增效果：`ecom-flavour-stage` 整页跟着商品换色、`scroll-product-pour` 商品一路跟着滚动变化、`carousel-card-expand` 小卡片放大成背景、`carousel-arc-strip` 弧形图片带、`img-accordion-strips` 选到会变宽的图片条、`card-menu-book` 翻开的菜单。来源和做法见 `docs/COLLECTION_PLAN_2026-12-24.md`。效果 127 → 133。
- 图片：瓶子和玻璃杯是自己算图的示范图；其余照片直接连 Unsplash，出处写在各自的 EFFECT.md。六张缩略图由示范页实际画面截取，不是 `gen_previews.py` 的默认画面；用 `--force` 重跑会被换掉（倒咖啡那张会变回空杯）。
- 验证：键盘、连续快点、减少动态、关闭 JS、390 / 768 / 1440px 版面和触控尺寸；全站操作测试与六种宽度重跑通过；收藏状态、模板升级、发布工具测试通过；公开输出 1,486 个文件、231 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。
- 发布：使用者已同意 commit 并推送 main → Actions → deploy。实际上线结果以 GitHub 和 Hostinger 为准。未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-24 · 全宽版面、深色页头和页脚（本地完成，未推送）

- 界面：`build/src/app.css` 重写，`app.js` 改首页、页头、页脚和筛选。全站用满窗口宽度，取代下一条的 1440px；页头、导航、页脚改深色；首页放大一套推荐并列出颜色和字体；新增按颜色找（网址参数 `col=`）；页头可以直接换项目；页脚改成目录。效果页默认打开「图片」分类。
- 文档：新增 `docs/COLLECTION_PLAN_2026-12-24.md`（收集计划，还没有执行）。
- 验证：旧链接与旧收藏、换样式与六种下载、品牌与客户链接、149 个效果和换页动画逐个打开、手机弹出面板、1920 / 1440 / 1280 / 1024 / 768 / 390px 满宽与横向溢出；收藏状态、模板升级、发布工具测试通过；公开输出 1,468 个文件、231 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。
- 构建输出文件数和下一条相同，模板内容没有改。推送 main 会触发 Actions → deploy。未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-24 · 仪表板版面、高清缩略图（本地完成，未推送）

- 界面：`build/src/app.js`、`app.css`、`guide.html` 与 `build.py` 外壳改成仪表板版面。全站同宽 1440px（页头、内容、页脚对齐）；左边深色导航加分类栏；首页是工作台；区块、效果、素材点一张图，右边放大看并直接复制（手机从底部弹出）；项目页左边切换项目、右边并排候选。深色模式已移除，旧的深色设定不再读取。
- 缩略图：`tools/gen_page_images.mjs` 重写，新增 `tools/encode_page_images.py`，77 套模板 523 张 AVIF（1200px 宽），最大 206KB，超过 300KB 会报错。旧的 368 张 WebP（从未提交过）由工具换掉。不支持 AVIF 的浏览器用原来的 JPG。
- 换页动画卡片改成停在半途的画面，鼠标指到会播一次。
- 修正模板：fine-dining 手机菜单按钮黑底黑字；bold-studio 首页和 404 页头白底白字（都在 `library/runtime/site.css`）。
- 验证：旧链接与旧收藏、换样式与六种下载、品牌与客户链接、149 个效果和换页动画逐个打开、手机弹出面板、1920 / 1440 / 1280 / 1024 / 768 / 390px 对齐与横向溢出；收藏状态、模板升级、发布工具测试通过；公开输出 1,468 个文件、231 个有效 ZIP，无 local_only 条目。未测：Safari、Firefox、真手机。
- 构建输出相对上一条记录：新增 523、修改 315、删除 368（旧 WebP）。推送 main 会触发 Actions → deploy。未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-12-24 · 网站界面重做、重复内容清理（本地完成，未推送）

- 界面：`build/src/` 的 app.js、app.css、library-state.js、guide.html 与 build.py 的外壳重做成中文、浅色默认；新增首页推荐、按区块找、客户品牌、项目并排比较、客户链接。导出、换色、换页动画、备份恢复保留；拿掉排序选单和左右对照（改成按一下看原本的样子）。旧网址和旧收藏可用。
- 删除（使用者确认过路径）：模板 tuition-centre、gilded-ledger、app-landing、cleaning-service、calm-spa；效果 testi-quote-slider、scroll-parallax-layers、divider-wave、divider-slant、divider-curve、divider-torn-paper（四种分隔线并入 decor-divider-sampler，波浪动画保留）；色板 Wellness、Trattoria、Paper。风格标签 30 → 17。
- 修正：expo-summit、folio-portfolio、pet-boutique、wedding-photo 首页大标题缩成 16px；restaurant-warm 在电脑上多出手机菜单按钮；`build/catalog.py` 的中文乱码。
- 新增：每套模板的中文简介（`line`）、`library/previews/pages/` 368 张整页和区块图、`tools/gen_page_images.mjs`。
- 验证：六组浏览器操作测试（旧链接与旧收藏、换样式与六种下载、品牌与客户链接、390px、768px、149 个效果和换页动画逐个打开）；下载的 PHP 站 25 页可执行；公开输出 1,313 个文件、231 个有效 ZIP，无 local_only；改过的 5 套模板逐页在 390 / 768px 检查。
- 构建输出相对改动前：新增 369、修改 367、删除 48。推送 main 会触发 Actions → deploy。未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-11-11 · 新增效果分类「网页点缀」（本地完成，未推送）

- 内容源：`taxonomy.json` 新增效果分类 `decor`（Page Decoration / 网页点缀，Layout & Sections 组），11 个库内自有条目：波浪背景、流体背景、渐层背景（线性 / 放射 / 网格）、颜色背景节奏、区块分隔形状对照、特制点插画、插画动画（滑到才播）、特制图标、线描花纹、轮播图背景（缺图占位）、漂浮形状动画背景；`effects/order.json` 追加；`planned` 列了下一批（照片遮罩、纹理、玻璃拟态、光晕、角落装饰、贴纸、手绘标注、视差、视频背景、吉祥物）。
- 缩略图：11 张 640×400 在云端 Chromium 按 `gen_previews.py` 同样的外壳和尺寸生成，`previews/hashes.json` 未更新，下次在本机运行 gen_previews 会重新渲染这 11 张。
- 验证：每个 snippet 在 1100px 与 390px 无横向溢出；动画等待播完后截图检查；`build.py` 本地构建通过（INDEX 显示 decor 11 项，public_html 生成 11 个 demo）。未运行 mobile_audit（这台机器没有 Chrome），未做键盘逐项检查（条目没有可操作的交互）。
- 发布：需要用户决定是否 push main（会触发 Actions → deploy）。未运行 FTP、deploy.py 或 --mark-uploaded。

## 2026-11-07 · 资源库与全库模板升级（GitHub 发布批次）

- 内容源：保留已批准 café 示范；其余 81 套基础交互/导航/页脚升级，64 套按行业配置外链摄影，另外 17 套保留插画/图解。修复重点模板的 CTA、产品演示、数量/费用/结账与规格缺货状态；更新 82 张生成缩略图。没有下载原始照片到库中。
- 文档与 Agent：实际执行记录在 `docs/TEMPLATE_UPGRADE_STATUS.md`；保留具名商品、人员、真实案例和菜谱步骤的真实素材需求。共用规则放 AGENTS.md，CLAUDE.md 保持引用入口。
- 验证：1,289 个独立 HTML 页在 390px 视口做几何检查；82 套首页另检 768px / 1440px。重点功能按执行记录单独操作。85 个独立 JavaScript 片段及 2 个 JSON 片段检查通过，收藏状态测试与模板回归检查通过；公开输出检查 980 文件、246 个有效 ZIP，无 local_only 目录条目；PHP 首页语法通过。局部几何检查不代表全部业务或无障碍认证。
- 构建输出相对网站 UX 阶段开始快照：新增 1、修改 493、删除 0；逐文件清单见 `docs/RELEASE_FILE_CHANGES_2026-11-07.json`。该快照已含之前本地 café 示范；此前两条 café 记录中的文件也会随 main 全量重建发布，不能将本清单当服务器已上传基线。
- 发布路线：按既有授权通过 main → Actions → deploy；本地已完成验收，GitHub/Hostinger 的实际结果以交付回报和平台状态为准。未运行 FTP 或 --mark-uploaded，本地 .vscode 未读取、未复制、未纳入发布。

## 2026-11-07 · 资源库网站 UX 优化（本地完成）

- 全库搜索、分类查找、Overview/导出说明、手机工具栏、三套模板比较、项目收藏/备注与 JSON 备份恢复；更新 Guide、架构与使用说明。其他模板仅整理 82 套建议清单，没有批量执行。
- 验证：JavaScript 语法、收藏状态单测、本地构建；浏览器桌面/手机/平板、项目恢复与可取消清空、候选比较；公开输出检查 980 文件、246 个有效 ZIP，无 local_only 目录条目。检查副本排除本地 .vscode，未读取配置。
- 相对网站阶段开始快照：新增 1，修改 6，删除 0。
  - 新增：`assets/library-state.js`
  - 修改：`api/catalog.json`
  - 修改：`assets/app.css`
  - 修改：`assets/app.js`
  - 修改：`data/manifest.json`
  - 修改：`includes/shell.html`
  - 修改：`index.php`
- 状态：本地生成，未 commit / push，未上传或标记已上传。模板统计为源码线索，未逐套完成浏览器验收。

## 2026-11-07 · Crumb & Co 页脚整理（本地待评审）

- 修复 `.cb-foot` 未命中共用 `.foot` 布局的问题，改为独立品牌 + 两组导航三栏；手机品牌整行、导航两栏。去除项目符号，显式设置可读的标题/链接色，统一 44px 导航点击高度。版权和隐私独立底栏，摄影署名折叠保留。
- 源文件同步：`library/templates/cafe-bakery/footer.html`、`nav.html`、`TEMPLATE.md`、`library/styles/cafe-bakery/DESIGN.md`；更新预览缓存和项目排错记录。
- 验证：实际桌面、手机、平板预览；没有页脚横向溢出，导航链接高度检查通过；三个导出 ZIP 完整性检查通过。所有模板页面共用此次页脚。
- 本次相对改动前快照需发布的 6 个修改文件：`api/website/templates/food/cafe-bakery/` 下的 `cafe-bakery.json`、`cafe-bakery.site.json`、`cafe-bakery-html-site.zip`、`cafe-bakery-php-site.zip`、`cafe-bakery-elementor-kit.zip`，以及 `data/manifest.json`。缩略图已刷新但图片内容未变；无新增或删除文件。
- 状态：仅本地更新，未 commit / push；评审后可通过 main → Actions → deploy 发布。未执行 FTP 或 `--mark-uploaded`。

## 2026-11-07 · Crumb & Co 高清外链摄影示范（本地待评审，未上线）

- 源库：`library/templates/cafe-bakery/` 的 7 个内容页、共享导航与样式、页脚来源、TEMPLATE.md、images.json；同步 `library/styles/cafe-bakery/DESIGN.md`。使用 8 张核验原始尺寸的远程摄影，不保存或打包照片原文件。已更新该模板网页缩略图。
- 验证：10 页分别在 390px / 768px 的横向溢出审计通过；实际浏览图片、手机导航与本地下单演示反馈；三个导出 ZIP 保留外链且不含照片原文件；排除本机 `.vscode/` 后公开输出检查通过。
- 本次构建内容差异（相对构建前快照）：修改 `api/website/templates/food/cafe-bakery/` 下的 `cafe-bakery.json`、`cafe-bakery.site.json`、`cafe-bakery-html-site.zip`、`cafe-bakery-php-site.zip`、`cafe-bakery-elementor-kit.zip`；修改 `data/manifest.json`、`previews/website/templates/food/cafe-bakery.jpg`。无新增网站资源。
- 本地输出里的旧 `.gitignore` 被正常重建清理；不是网站资源，不需要据此删除服务器文件。其余 ZIP 的时间戳字节差异不算内容修改。构建产生的旧上传暂存副本删除已恢复，避免混入功能变更。
- 状态：尚未 commit / push，Hostinger 尚未更新。评审后可走 main → Actions → deploy 自动部署，无需手工上传；若改用人工上传，只需上述 7 个修改文件。未运行 `--mark-uploaded`。

> 从 `CLAUDE.md` 搬出来的（2026-10-20），避免 CLAUDE.md 太大。**规则不变：每次 `public_html/` 有更新，都要在回复里列出需要上传的文件，并把记录追加到这份文件的最上面（新的写最上面）。**

## 记录（新的写最上面）
- **2026-10-25（界面体验第二轮：场景入口 + 搜索同义词）**：只改网站界面，没动 `library/` 内容。① 搜索：多个词按「并且」匹配（`restaurant warm` 只留同时满足的）；每个词会连同同义词一起找（`coffee` / `咖啡` 都能找到 café 类；词表 `SYN` 在 `app.js` 里，一行一组，漏的词直接往里加）；原来的子串匹配保留（打一半也能搜）。搜不到时：模板分区会按拼写（含字母换位，如 `restuarant`）和同义词建议最接近的类型 / 行业 / 风格，点一下就套用；同分区所属领域里其它分区有命中的话，显示「Also found in 分区 · 数量」。② 模板列表顶部新增「I'm building 我要做」一排场景按钮：Restaurant & café（9）、Online shop（22）、Business site（13）、Portfolio（10）、Education（10）、Health & wellness（11）；本质是预选筛选（只用 taxonomy 里已有的 ID），网址会跟着变，所以可分享；已有筛选或搜索词时这一排自动收起；命中少于 3 个的场景不显示；手机上这一排可横向滑动。图形领域没放场景（只有 5 张设计，且 social 类型是 0 张）。另修了一处：`.layout>main{min-width:0}`，让主栏在手机宽度下可以收缩。已验证（本地 Chrome 无头）：第二轮 26 项脚本检查、第一轮回归 32 项、390 / 768 宽度溢出 14 项，全过。**没测**：真机触摸、Safari / Firefox；同义词词表覆盖面是我手写的，需要你用真实搜索习惯补。需要上传（均为修改）：`assets/app.js`、`assets/app.css`。其余文件无变动。
- **2026-10-25（界面体验第一轮：筛选写进 URL + 「我的清单」）**：只改网站界面，没动 `library/` 内容，数量不变。① 列表的分区、搜索词、筛选、排序都写进 hash（`#/?s=template&ind=restaurant&sty=warm&q=cafe`；效果 `ec` `tech`、转场 `tg`、图形 `gt` `gs`、素材 `ac`），刷新、浏览器 Back、分享链接都能还原；用 `replaceState`，不增加历史记录；未知参数会被忽略。从详情页返回时回到原来的筛选和滚动位置；效果 / 转场 / 图形 / 素材详情页的 Back 现在回到对应分区（以前回到模板）。旧链接 `#/<类型>/<slug>`、`#/guide` 不变。② 每张卡片和详情页顶栏加爱心，顶栏新增「My list」页（`#/saved`），收藏存在浏览器 localStorage（`dl_favs`，只在本机），页内有「Copy for Claude Code」（按已收藏条目和当前定制值生成 `export_site(...)` / `get_effect` / `get_graphic` 等调用，没定制过的写模板默认值）、「Copy list」、「Clear all」；失效的 slug 会列出并可移除。新增图标 `heart`（`build/ui_icons.py`）。已验证（本地 Chrome 无头 + 同源 iframe 脚本）：32 项脚本检查全过——URL 还原、点击筛选不增历史、滚动恢复（900→900）、收藏持久化、各分区深链、非法参数容错；另有 14 项宽度检查：390 / 768 宽度下列表、My list、模板详情页、Guide 均无横向溢出。**没测**：真实手机触摸（爱心 `pointer:coarse` 下 44px 靠 CSS 规则，未在真机确认）、Safari / Firefox。需要上传（均为修改）：`assets/app.js`、`assets/app.css`、`includes/shell.html`。`index.php` 本身没变，不用重传。其余 246 个文件（模板 zip）仅字节差异，可不传。
- **2026-10-23（新模板 `grownotic`，为 grownotic.com 定制）**：模板 81 → 82。「Orbit」：logo 的开口圆环 + 向右上的箭头是唯一图形语言；近黑 / 暖白深浅交替，一个橙 #F96405；Montserrat + DM Sans（库里没有别的模板用 Montserrat 当标题字）。11 页（首页、Services、About、Contact、Portfolio、Case、Blog、Post、Learning、Privacy、404）。与最接近的 `loft-industrial` 相比：它是工业窄体粗字 + 橙色点缀，这套是宽字距几何体 + 圆环构图，首屏 / 流程 / Footer 结构都不同。文案取自 grownotic 项目视觉稿，未确认的事实带 `[待你填]`。纯 CSS 动效（入场箭头、跑马灯、滚动渐入、阅读进度条），支持 reduced-motion。手机端 390 / 768 `mobile_audit` 11 页通过。需要上传（均新增）：`api/website/templates/business/grownotic/`（含 3 个 zip、`grownotic.json`、`grownotic.site.json`）、`previews/website/templates/business/grownotic.jpg`；修改：`api/catalog.json`、`api/index.json`、`data/manifest.json`。注意：本次 build 前没有做 MD5 快照（第一次快照脚本出错），「修改」清单是按以往条目推断、未经比对；最稳妥是整个 `public_html/` 打 zip 上传。不上传：`library/`、`tools/`、`_work/`。
- **2026-10-19（界面图标 + Logo：`index.php` 外壳）**：网站界面里所有 emoji（📚🌐📄✨🎞🖼🧩📥🟢🟣🎨ℹ️）和用文字符号当图标的地方（☀☾⌕⚲⬇↗↺▾▸✕✓✗▶⇆✦←‹›）全部换成自绘 SVG 图标（28 个，24 格、1.7 描边、跟随 `currentColor`），左上角的「📚 Design Library」文字标题换成横向长方形 SVG Logo（单行锁定：「D + 书架条」方块 + 粗圆线条字母 DESIGN（跟随正文色）+ LIBRARY（橙色），不依赖字体，亮 / 暗主题都适用；「无 JavaScript」提示里的标题也用同一个 Logo；浏览器标签栏的 `<title>` 只能是文字，用 favicon 方块代替），favicon 同步改成同一个方块。图标精灵 + Logo 定义在 `build/ui_icons.py`，由 `build.py` 内联进 `includes/shell.html`（即 `index.php` 输出的页面）；`app.js` 里用 `I('name')` 引用。已验证：暗 / 亮主题、手机宽度顶栏、筛选勾选框、预览页返回 / 上一个 / 下一个、导出抽屉。需要上传：`assets/app.js`、`assets/app.css`、`assets/favicon.svg`、`includes/shell.html`（均为修改）。`index.php` 本身没变，不用重传。其余文件无变动。
- **2026-10-19（新模板 `blue-hour`，Immersive 系列收官）**：模板 80 → 81。旅游 / 摄影远征站「蓝调时刻」（9 页：首页、出发列表（季节筛选）、出发详情、日志（分类筛选）、文章、作品印刷（尺寸 / 纸张选择器）、关于、联系、404）。Josefin Sans + Source Serif 4；午夜紫黑 + 第一缕光金色 + 暮色薰衣草（与库里 5 个深色模板的橙 / 粉红 / 薄荷 / 朱红 / 绿都不同）。图片全部是自绘 SVG 场景（极光 / 沙丘 / 雪峰 / 海岸 / 夜城 / 雾林 / 人像剪影），换成真实照片即可。用到本系列全部 15 个新效果（字里藏图 Hero、钉住的场景叠换、悬停跟随图的出发列表、自己画出来的行程线、遮罩展开的画框、WebGL 水波的印刷图、红蓝错位的日志封面、数字与形状变形、放大隧道时间线、乱码解码文字、指针填充按钮等），脚本按页面作用域运行并支持预览里的页面切换。`library/runtime/live-map.json` 新增 `"blue-hour": []`（自带动效，关闭通用 Live 层）。手机端 390 / 768 `mobile_audit` 9 页通过（中途修过文章页标题在 390 宽度的 22px 溢出）。缩略图已生成。需要上传：`api/website/templates/travel-events-property/blue-hour/`（新增，含 zip）、`previews/website/templates/travel-events-property/blue-hour.jpg`；修改：`api/catalog.json`、`api/index.json`、`data/manifest.json`。不上传：`library/`、`tools/`、`_work/`（含 `_work/blue-hour-src/` 生成脚本）。
- **2026-10-19（Immersive 系列 · 第二批：10 个效果 + 2 个转场）**：效果 112 → 122，转场 20 → 22。图片类：`img-rgb-split`（三色通道随滚动速度 / 指针横扫错位，纯 CSS 滤镜 + 混合模式）、`img-strip-slices`（图被切成 8 条，按奇偶从上下依次拼合）、`img-mask-text`（超大字当窗口，里面的图随滚动移动）。滚动叙事类：`scroll-number-morph`（数字计数 + 形状在圆 / 方 / 三角 / 星之间变形）、`scroll-velocity-skew`（滚动速度驱动卡片倾斜并弹回）、`scroll-zoom-tunnel`（一串画框的纵深穿越）、`scroll-path-draw`（随滚动画出的曲线与站点，按真实布局生成）、`smooth-scroll-lite`（只平滑鼠标滚轮，带开关）。文字 / 交互类：`text-scramble`（乱码逐字解码，宽度锁定不抖动）、`button-pointer-fill`（填充从指针进入点涌入、向离开点收回）。转场：`diamond-spin`（菱形边转边展开；原计划「圆形从点击位置展开」纯 CSS 跨文档转场拿不到点击坐标，去掉坐标就只是 `circle` 换起点，所以改为新的菱形旋转遮罩）、`slice-stagger`（5 条竖条从底部依次升起，与同时张开的 `shutter` 不同）。需要上传（均新增，路径已核对）：
  - `api/website/effects/content/images/`：`img-rgb-split.html`、`img-strip-slices.html`、`img-mask-text.html`；`content/text/text-scramble.html`；`content/buttons/button-pointer-fill.html`；`interaction/scroll/`：`scroll-number-morph.html`、`scroll-velocity-skew.html`、`scroll-zoom-tunnel.html`、`scroll-path-draw.html`、`smooth-scroll-lite.html`（路径前缀都是 `api/website/effects/`）
  - `api/website/fx/` 下与上面同分组同名的 10 个 `.json`
  - `previews/website/effects/` 下与上面同分组同名的 10 个 `.jpg`
  - `api/website/transitions/wipe/diamond-spin.css`、`api/website/transitions/pattern/slice-stagger.css`
  - 修改：`api/catalog.json`、`api/index.json`、`data/manifest.json`（与上一条共用）。其余文件仅字节差异，可不传。
- **2026-10-19（Immersive 系列 · 7/20：`img-art-pack`、`img-clip-reveal`、`img-scroll-zoom-pin`、`scroll-scene-stack`、`text-split-lines`、`cursor-image-follow`、`img-liquid-distort`）**：效果 105 → 112。新增 `img-liquid-distort`（WebGL 着色器让图片随指针水波扭曲并带红蓝色分离，强度随速度衰减；无 WebGL / 减少动态时回退为原图；与 `img-hover-zoom` / `img-magnifier` / `img-clip-reveal` 不同：这是对像素做位移）。新增 `cursor-image-follow`（作品列表悬停时对应图片跟随光标，带延迟与倾斜；键盘聚焦固定在行右侧，触屏改为点行展开行内预览；与装饰性的 `cursor-follower-dot` / `cursor-trail` / `cursor-spotlight` 不同）。新增 `text-split-lines`（自动按真实换行拆分任意标题 / 段落，每行由自己在屏幕里的位置驱动、从遮罩升起并可倒放；与 `heading-split-reveal` 的手写分行 + 加载播放、`scroll-linked-text-fill` 的逐词变色不同）。新增 `scroll-scene-stack`（钉住一屏、滚动中连续换 4 个场景：新图从下擦上盖住旧图、文字交叉淡入，带可点场景导航与进度条；与 `img-scroll-zoom-pin`、`scroll-sticky-index` 不同）。新增 `img-scroll-zoom-pin`（钉住一张图，滚动时框放大到满屏、标题升起、再升起下一幕卡片；与 `scroll-sticky-index` / `scroll-stack-cards` 不同：它让图本身从框放大到全屏）。新增 `img-clip-reveal`（滚动连动遮罩展开图片：圆 / 菱形 / 百叶 / 拱形四种形状，进度写入 `--p`，可倒放；与 `scroll-before-after-wipe` 的拖动对比不同）。新增「图形图片包」（6 种自绘 SVG 假照片：流体色球 / 几何 / 等高线 / 胶片颗粒 / 人像剪影 / 产品立台，随主题色变化），是后续滚动叙事 / 图片变形效果的占位图来源。需要上传：`api/website/effects/content/images/img-art-pack.html`、`…/img-clip-reveal.html`、`…/img-scroll-zoom-pin.html`、`api/website/effects/interaction/scroll/scroll-scene-stack.html`、`api/website/effects/content/text/text-split-lines.html`、`api/website/effects/content/images/img-liquid-distort.html`、`api/website/effects/interaction/cursor/cursor-image-follow.html`、`api/website/fx/content/images/img-art-pack.json`、`…/img-clip-reveal.json`、`…/img-scroll-zoom-pin.json`、`api/website/fx/interaction/scroll/scroll-scene-stack.json`、`api/website/fx/content/text/text-split-lines.json`、`api/website/fx/content/images/img-liquid-distort.json`、`api/website/fx/interaction/cursor/cursor-image-follow.json`、`previews/website/effects/content/images/img-art-pack.jpg`、`…/img-clip-reveal.jpg`、`…/img-scroll-zoom-pin.jpg`、`previews/website/effects/interaction/scroll/scroll-scene-stack.jpg`、`previews/website/effects/content/text/text-split-lines.jpg`、`previews/website/effects/content/images/img-liquid-distort.jpg`、`previews/website/effects/interaction/cursor/cursor-image-follow.jpg`（均新增）；修改：`api/catalog.json`、`api/index.json`、`data/manifest.json`。`api/.htaccess`、`previews/.htaccess` 与 zip 仅字节差异，可不传。系列做完前先不必每项都上传，最后一起传。
- **2026-10-16（新模板 `job-atlas`）**：模板 79 → 80。职业图鉴（来源结构：`Aiden Personal/career` 的 模块→领域→职位档案；视觉重做成图鉴风，未使用 `career/private/`）。Zilla Slab + Lato，墨青 / 靛紫 / 赭黄 / 玫瑰四个书架色，24 个领域自绘 SVG 徽章，日晷（一天）、薪资阶梯、地铁线发展路径，另有对比 / 兴趣配对 / 转行地图三个小工具，共 10 页，手机端 390 / 768 通过，缩略图已生成。薪资数字是示意数据。需要上传：`api/website/templates/learning/job-atlas/`（新增，含 zip）、`previews/website/templates/learning/job-atlas.jpg`、`api/catalog.json`、`api/index.json`、`data/manifest.json`。不上传：`library/`、`tools/`、`_work/`。
- **2026-10-16（新模板 `petal-desk`）**：模板 78 → 79。来源：`Aiden Personal/wptasks`（PHP 任务管理器，Femine 玫瑰风）重新设计：配色换成桑椹墨 + 玫瑰红 + 鼠尾草绿，Fraunces + Hanken Grotesk（Caveat 仅作便条），底部悬浮 Dock 导航，色块手风琴任务、花边阶段路径、圆环 + 分段进度、自绘 SVG 图标（无 Emoji），9 页，手机端 390 / 768 通过，缩略图已生成。需要上传：`api/website/templates/business/petal-desk/`（新增，含 zip）、`previews/website/templates/business/petal-desk.jpg`、`api/catalog.json`、`api/index.json`、`data/manifest.json`。不上传：`library/`、`tools/`、`_work/`。（`_work/upload/UPLOAD.md` 因尚无基线显示全部文件，只传以上即可。）
- **2026-10-15（素材库）**：新增素材库（73 个自有 SVG：线条 / 形状 / 边框 / 贴纸 / 图标 / 纹理 / 背景），网站 Graphic 下多了 Assets 页；新增 `tools/gen_assets.py`、`tools/ingest_asset.py`；MCP 新增 `get_asset`、`export_asset`。taxonomy 新增 `asset_cats`、`asset_groups`。本地另有 1 个 `local_only` logo（`grownotic-logo`，不上传）。需要上传：`assets/app.js`、`assets/app.css`、`data/manifest.json`、`api/catalog.json`、`api/index.json`、`api/taxonomy.json`、新增 `api/graphic/assets/`。与上一条的目录重整一起上传即可（整体重传）。
- **2026-10-15（目录重整 + 首次真实构建）**：装好 Python 3.15 后跑通了 `build.py`（`py build\build.py`）。`build.py` 加了 `rmtree` 清只读属性的处理（Google Drive 会把文件夹标成只读，导致 WinError 5）。**`public_html` 目录重整**：`api/templates|effects|fx|transitions` → `api/website/…`，`api/graphics` → `api/graphic/designs`，`previews/templates|effects` → `previews/website/…`；旧链接 301。**需要整体重传 `public_html/`**（先删服务器上旧的 `api/`、`previews/`，再上传 `_work/upload/files/` 里的全部内容），然后在服务器确认 `index.php`、`.htaccess`、`api/.htaccess` 都在。上传完成后运行 `py build\build.py --mark-uploaded` 建立基线。
- **2026-10-14（Graphic 领域）**：库分成 Website / Graphic 两个领域；新增平面设计 4 张：`swiss-event-poster`（海报）、`neobrutal-tutorial-thumb`（缩略图）、`darkluxury-launch-banner`（横幅）、`clay-studio-product-card`（产品图）。taxonomy 新增 `domains`、`graphic_types`。**本机没有 Python，`build.py` 没跑**；`public_html/` 已用 Node 脚本手动同步了 Graphic 部分（`assets/app.js`、`assets/app.css`、`data/manifest.json`、`api/catalog.json`、`api/taxonomy.json`、`api/graphics/`），并补齐了缺的 `previews/`（94 → 183 张）。已在 Edge 里用真实 manifest 验证过页面。注意 `public_html/` 根目录当前缺 `index.php`、`.htaccess`、`api/index.json`（不是这次删的），装好 Python 后跑一次 `python build/build.py` 会全部重新生成，再按 `_work/upload/UPLOAD.md` 上传。涉及的文件：`assets/app.js`、`assets/app.css`、`data/manifest.json`、`api/catalog.json`、`api/index.json`、`api/taxonomy.json`，新增 `api/graphics/`（poster / thumbnail / banner / product 各一个文件夹）。不上传：`library/`、`tools/`、`_work/`、`.vscode/`。
- **2026-10-14**：模板去重（阶段 2 + 内页个性化）。**阶段 2 重做 13 个**（新导航 / 页脚 / 首页 + 专属 CSS + `DESIGN.md`，并整页重写 about 与 1–2 个关键页）：`restaurant-warm`（点餐饭套搭配器）、`retro-diner`（小票点餐）、`hope-foundation`（捐款换算卡）、`bright-academy`（周课表搭建）、`clay-beauty`（色号查找）、`boutique-rose`（整套搭配）、`estate-prime`（房源搜索 + 月供）、`swiftline`（顶栏查单 + 报价）、`autoline-motors`（并排对比）、`fitness-energy`（课程板 + 心率区间）、`construction-pro`（进度表 + 造价）、`fixit-home`（三步估价）、`green-acre`（蔬菜箱 + 收获日历）。**内页个性化**：阶段 1 的 13 个与阶段 2 的 13 个共 26 个模板，用「布局预设」在结构上重排共享内页区块（服务 / 团队 / 评价 / 图库 / 博客 / FAQ / 价格 / 关于 / 联系 / CTA / 流程），并各整页重写 about 与 services（或等价页）；未整页重写的内页仍是通用区块文案。手机端 390 / 768px 各约 590 页检查通过。
  - 修改文件夹（整个文件夹重传，含 zip）：`api/templates/` 下 26 个：aurora-cowork、autoline-motors、boutique-rose、bright-academy、civic-hall、clay-beauty、construction-pro、dental-care、estate-prime、evergreen-weddings、fitness-energy、fixit-home、gilded-ledger、green-acre、happy-paws、hope-foundation、lens-light、lexington-law、neon-nexus、nordic-interiors、pulse-records、quiet-grace、restaurant-warm、retro-diner、swiftline、wanderlust-travel
  - 修改：对应缩略图 `previews/t-<slug>.jpg`（16 张）、`api/catalog.json`、`api/index.json`、`data/manifest.json`
  - 不上传：`library/`、`tools/`、`_work/`、`.vscode/`。
  - 仍未重做的旧模板（有自己专属 CSS 的以外）：`enterprise-blue`、`calm-spa`、`modern-saas`、`fine-dining`、`bold-studio`、`magazine-classic`、`pixel-arena`（各自保留为「经典版式」）。
- **2026-10-13（五）**：模板去重（阶段 1）。依据：旧模板 33 个由同一生成器出稿、没有各自 CSS，构图高度雷同。**重做 13 个**（保留 slug 与页面清单，重写导航 / 页脚 / 首页并附带专属 CSS 与 `DESIGN.md`，未重做的内页用共享区块套用新皮肤）：`civic-hall`、`happy-paws`、`neon-nexus`、`aurora-cowork`、`evergreen-weddings`、`quiet-grace`、`gilded-ledger`、`lens-light`、`nordic-interiors`、`wanderlust-travel`、`pulse-records`、`dental-care`、`lexington-law`。**换字体 8 个**：`sprint-gear`（Anton→Bebas Neue）、`renovo-studio`（Playfair→Libre Bodoni）、`heirloom-classic`（Cormorant→Newsreader）、`casa-makeover`（Fredoka→Quicksand）、`curve-modern`（Bricolage→Plus Jakarta Sans）、`pixel-arena`（Bricolage→Orbitron）、`estate-prime`（Cormorant→Libre Caslon Text）、`autoline-motors`（Archivo→Chakra Petch）。**下架 `court-club`**（与 `court-line` 重复，已归档到 `_work/archive/court-club/`）；模板 79 → 78。手机端 390 / 768 检查通过（共 21 个模板、约 420 页）。
  - 修改文件夹（整个文件夹重传，含 zip）：上述 13 + 8 个模板的 `api/templates/<slug>/`
  - 修改：对应 21 张 `previews/t-<slug>.jpg`、`api/catalog.json`、`api/index.json`、`data/manifest.json`
  - 删除：Hostinger 上的 `api/templates/court-club/`、`previews/t-court-club.jpg`
  - 不上传：`library/`、`tools/`、`_work/`、`.vscode/`。
  - 剩余待做（阶段 2）：`restaurant-warm`、`retro-diner`、`hope-foundation`、`bright-academy`、`clay-beauty`、`boutique-rose`、`estate-prime`（同款左文右图）、`swiftline`、`autoline-motors`、`fitness-energy`、`construction-pro`、`fixit-home`（深色斜切）、`green-acre`（杂志式）。
- **2026-10-13（四）**：`slant-pro` 改版并改名 `court-line`（使用者认为与 kpsmash / kumpoo 太像）。浅色 + 严格黑 / 灰 / 白，Bricolage Grotesque + Instrument Sans + IBM Plex Mono，球场图纸首屏，无斜切；9 页（含 Sitemap）；模板数不变（79）。手机端 390 / 768 检查通过，缩略图已重拍。
  - 新增文件夹：`api/templates/court-line/`（`court-line.json`、`court-line.site.json`、三个 zip）
  - 删除：Hostinger 上的 `api/templates/slant-pro/`、`previews/t-slant-pro.jpg`
  - 新增 / 修改：`previews/t-court-line.jpg`、`api/catalog.json`、`api/index.json`、`data/manifest.json`
  - 不上传：`library/`、`tools/`、`_work/`。build 遇 Google Drive 只读属性时按本文「上传到 Hostinger 的记录」一节的办法清除后重跑。
- **2026-10-13（三）**：新增 12 个教学 / 知识类模板（模板 67 → 79）。taxonomy 新增行业 `language`、`coding`、`arts`、`exam`、`culinary`、`lifestyle`、`psychology`。
  - 在线课程平台（6）：`commit-camp`（编程，IDE 版式）、`plainspeak-english`（英语，瑞士网格 + 等级测试）、`nihongo-path`（日语，学习路径 + 假名练习）、`fermata-piano`（音乐，五线谱 + 可弹键盘 + 节拍器）、`atelier-wall`（美术，作品墙 + 前后对比）、`pass-lab`（考证，仪表盘 + 模拟测验 + 学习计划器）
  - 内容 / 知识库（6）：`wok-and-steam`（中餐）、`washoku-note`（日式家常）、`sugar-and-crumb`（烘焙甜点，烤盘换算）、`daily-table`（家常综合，一周菜单 + 购物清单）、`knack-index`（生活知识，实时搜索索引卡）、`mind-notes`（心理学，翻面概念卡 + 自测 + 呼吸练习）
  - 新增文件夹：`api/templates/` 下上述 12 个模板文件夹（各含 `.json`、`.site.json`、3 个 zip）
  - 新增文件：`previews/t-<上述 12 个 slug>.jpg`
  - 修改：`api/catalog.json`、`api/index.json`、`api/taxonomy.json`、`data/manifest.json`
  - 另有变动（非本次创建，build 时顺带更新）：`api/templates/diamond-shop/`、`previews/t-diamond-shop.jpg`
  - 手机端 390 / 768px 自动检查通过。不上传：`library/`、`tools/`、`_work/`、`.vscode/`。
- **2026-10-13（二）**：新增 3 个日式模板（各自独特风格）：`kissa-showa`（昭和喫茶店，11 页）、`ippon-dojo`（武道道场，黑黄毛笔，12 页）、`hanabi-matsuri`（夏夜祭典，灯笼导航，11 页）。手机端 390 / 768px 检查通过。（目录现有 67 个模板，含库里已有的 `diamond-shop`。）
  - 新增文件夹：`api/templates/kissa-showa/`、`api/templates/ippon-dojo/`、`api/templates/hanabi-matsuri/`（各含 `.json`、`.site.json`、3 个 zip）
  - 新增文件：`previews/t-kissa-showa.jpg`、`previews/t-ippon-dojo.jpg`、`previews/t-hanabi-matsuri.jpg`
  - 修改：`api/catalog.json`、`api/index.json`、`data/manifest.json`
  - 不上传：`library/`、`tools/`、`_work/`、`.vscode/`。
- **2026-10-13（三）**：`diamond-shop` 改版 v2（使用者否决 v1 的白底红 Hero / Rubik 配色字体；参考 kumpoo.com 改为暗色页头 + 白底商品区，Saira + Hanken Grotesk）；随后按反馈把 surface 骨白改纯白、白色商品卡 / 分类牌改为「浅灰板 + 黑色粗线 + 红斜标记」。手机端检查（390 / 768）15 页通过；缩略图已重拍。
  - 修改文件夹：`api/templates/diamond-shop/`（`diamond-shop.json`、`diamond-shop.site.json`、三个 zip）
  - 修改：`previews/t-diamond-shop.jpg`、`api/catalog.json`、`data/manifest.json`
  - 不上传：`library/`、`tools/`、`_work/`。
- **2026-10-13（二）**：新增模板 `diamond-shop` v1（运动用品多品类电商店，15 页）。已被上一条改版取代；首次上传时按上一条的内容上传即可。
- **2026-10-13**：修复「所有效果打开都显示 Could not load this effect」——效果详情原放在 `data/fx/`，被 `.htaccess` 的 403 挡住，浏览器 fetch 不到；改放 `api/fx/`。
  - 新增文件夹：`api/fx/`（105 个 `<效果 slug>.json`）
  - 修改：`assets/app.js`、`data/manifest.json`（如有变）
  - 删除：Hostinger 上的 `data/fx/` 整个文件夹（不再使用）
  - 不上传：`library/`、`tools/`、`_work/`。
- **2026-10-12（三）**：新增 2 个日式模板（模板 61 → 63），各 13 页：`aizome-goods`（藍染手作店 ecommerce：暖帘首屏 + 色见本）、`tsukimi-ryokan`（月见温泉旅馆 company/landing，深色：当日月相 + 襖手风琴客房）。`build/build.py` 改为清空 `public_html/` 时**保留 `.vscode/`**（不再删 sftp.json）。
  - 新增文件夹：`api/templates/aizome-goods/`、`api/templates/tsukimi-ryokan/`（各含 `.json`、`.site.json`、`-html-site.zip`、`-php-site.zip`、`-elementor-kit.zip`）
  - 新增文件：`previews/t-aizome-goods.jpg`、`previews/t-tsukimi-ryokan.jpg`
  - 修改：`api/catalog.json`、`api/index.json`、`data/manifest.json`
  - 不上传：`library/`、`tools/`、`_work/`、`.vscode/`。
- **2026-10-12（二）**：新增模板 `slant-pro`（运动品牌公司站，8 页；模板 60 → 61）。来源：PR Smash logo + prindaustinjb.com 样式；站型 company / ecommerce，行业 sports。
  - 新增文件夹：`api/templates/slant-pro/`（`slant-pro.json`、`slant-pro.site.json`、`slant-pro-html-site.zip`、`-php-site.zip`、`-elementor-kit.zip`）
  - 修改：`api/catalog.json`、`api/index.json`、`data/manifest.json`
  - 未做：`previews/t-slant-pro.jpg` 缩略图（没有会回退到 iframe；要跑 `python tools/gen_previews.py` + 再 build）；`tools/mobile_audit.py` 手机端自动检查（本次没有浏览器环境，需要之后补跑）。
  - 不上传：`library/`、`tools/`、`_work/`。
- **2026-10-12**：新增 13 个模板（模板 47 → 60）；网站首页提速（静态缩略图 + 精简 manifest）；模板预览 Live 层。
  - 新增模板文件夹：`api/templates/` 下 `cafe-bakery`、`salon-studio`、`tuition-centre`、`auto-workshop`、`homestay-stays`、`folio-portfolio`、`accounting-firm`、`herbal-clinic`、`wedding-photo`、`expo-summit`、`cleaning-service`、`pet-boutique`、`app-landing`
  - 新增文件夹：`previews/`（165 张缩略图）、`data/fx/`（105 个效果详情）
  - 修改：`assets/app.js`、`assets/app.css`、`data/manifest.json`、`api/catalog.json`、`api/index.json`、`api/taxonomy.json`
  - 不上传：`library/`、`tools/`、`_work/`。
- **2026-10-11（三）**：网站界面手机版筛选面板改为从左侧滑入（默认收起，点 Filters 打开，点遮罩 / 向左滑 / Esc 关闭）。修改：`assets/app.js`、`assets/app.css`、`data/manifest.json`。
- **2026-10-11（二）**：手机端 / 触屏优化（效果、模板、网站界面）。
  - 修改：`assets/app.js`、`assets/app.css`、`data/manifest.json`（网站界面：手机底部筛选面板、搜索、顶栏换行、底部抽屉式 Customize）
  - 修改文件夹（整个文件夹重传）：`api/effects/`（全部 105 个效果的基础样式改了 `box-sizing` 和触屏 44px 规则，其中 66 个另加了触屏悬停替代）
  - 修改文件夹：**整个 `api/templates/`**（共享样式 `library/runtime/site.css` 修了手机端：倒计时、标题换行、导航溢出，所以 47 个模板的导出文件都变了；其中 14 个新模板另有各自的手机端 CSS）— `oakline-furniture`、`loft-industrial`、`curve-modern`、`heirloom-classic`、`sprint-gear`、`trailhead-outdoor`、`court-club`、`peak-performance`、`renovo-studio`、`blueprint-build`、`casa-makeover`、`thai-touch`、`reflex-point`、`tuina-heritage`（手机端 CSS）
  - 修改：`api/catalog.json`、`api/index.json`（如有变化）
  - 新增工具（不上传）：`tools/fx_touch_patch.py`、`tools/mobile_audit.py`；备份 `_work/archive/effects-before-touch/`
- **2026-10-11**：新增 8 个效果（效果 97 → 105），新增 2 个效果分类 `widgets`、`nav`。
  - 新增文件夹：`api/effects/widgets/`（`float-whatsapp-cta.html`、`badge-open-now.html`）、`api/effects/nav/`（`nav-bottom-tab.html`）
  - 已有文件夹里新增：`api/effects/forms/`（`form-multistep.html`、`form-postcode-checker.html`）、`api/effects/ecom/`（`ecom-reward-tiers-bar.html`）、`api/effects/scroll/`（`scroll-stack-cards.html`）、`api/effects/modal/`（`modal-drawer.html`）
  - 修改：`api/catalog.json`、`api/index.json`、`api/taxonomy.json`、`data/manifest.json`
  - 删除：无。
- **2026-10-09（四）**：api 目录改为文件夹分类（见上）。需要**整个重新上传**：先在 Hostinger 删掉旧的 `api/` 文件夹（里面旧的平铺文件 `api/templates/*.json`、`api/downloads/`、`api/effects/*.html` 不再使用），再上传新的整个 `api/`、`assets/app.js`、`data/manifest.json`。
- **2026-10-09（三）**：新增 13 个模板（模板 34 → 47）、16 个效果（81 → 97）、6 个页面转场（14 → 20）。
  - 模板（运动 4 / 装修 3 / 按摩 3 / 家具 3）：`loft-industrial`、`curve-modern`、`heirloom-classic`、`sprint-gear`、`trailhead-outdoor`、`court-club`、`peak-performance`、`renovo-studio`、`blueprint-build`、`casa-makeover`、`thai-touch`、`reflex-point`、`tuina-heritage`
  - 效果：`card-material-swatches`、`card-room-hotspot`、`ecom-color-swatch-swap`、`ecom-compare-bar`、`ecom-size-picker`、`ecom-sticky-buy-bar`、`form-booking-slots`、`form-budget-slider`、`form-style-quiz`、`header-category-rail`、`img-360-viewer`、`img-hotspot-tags`、`img-magnifier`、`scroll-before-after-wipe`、`stat-body-map`、`text-price-roll`
  - 转场：`shutter`、`curtain-split`、`ink-bleed`、`halftone`、`glitch`、`door-swing`
  - 新增文件（public_html/ 下）：`api/templates/<模板>.json`、`api/templates/<模板>.site.json`（13 个模板各 2 个）；`api/downloads/<模板>-html-site.zip`、`-php-site.zip`、`-elementor-kit.zip`（13 个模板各 3 个）；`api/effects/<效果>.html`（16 个）；`api/transitions/<转场>.css`（6 个）
  - 修改（内容有变）：`api/catalog.json`、`api/index.json`、`api/taxonomy.json`、`data/manifest.json`
  - 删除：无。注意：`api/transitions/*.css` 与 `api/effects/*.html` 的旧文件没动。
- **2026-10-09（二）**：新增模板 `oakline-furniture`（家具电商，13 页；模板 33 → 34）；taxonomy 新增行业 sports / furniture / massage。
  - 新增：`api/templates/oakline-furniture.json`、`api/templates/oakline-furniture.site.json`、`api/downloads/oakline-furniture-html-site.zip`、`oakline-furniture-php-site.zip`、`oakline-furniture-elementor-kit.zip`
  - 修改（内容有变）：`api/catalog.json`、`api/index.json`、`api/taxonomy.json`、`data/manifest.json`
  - 删除：`.vscode/sftp.json`（被 build 清掉，不是要传的文件，见下方注意）。
- **2026-10-09**：新增 5 个 scroll 效果（效果 76 → 81）。
  - 新增：`api/effects/scroll-linked-text-fill.html`、`scroll-parallax-layers.html`、`scroll-sticky-index.html`、`scroll-snap-sections.html`、`scroll-horizontal-pin.html`
  - 修改（内容有变）：`api/catalog.json`、`api/index.json`、`data/manifest.json`
  - 其余文件（zip、模板 json、旧效果 html 等）仅字节/换行差异，可不传。

