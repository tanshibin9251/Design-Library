# Design Library 设计资源库

个人设计工作台：收集模板、效果、转场、平面设计配方与素材，再搜索、预览、定制和复用。支持 HTML / CSS / JS / PHP，也提供 Elementor 重建参考包与本地 MCP。

网站分成「首页、找网站、区块、效果、素材、项目」六页。实际数量见生成的 [目录](library/INDEX.md)，新增资源后需构建刷新，不在多份说明里手工维护总数。

## 用网站挑选设计

1. 在首页把「我要帮谁做网站，感觉要怎样」换成你的客户，看推荐；或往下用颜色、行业、风格和中英文关键词找。
2. 只缺一个价格表、常见问题或联系页时，去「区块」。
3. 按「套上客户品牌」填名称、颜色和 Logo，全部模板会一起换。品牌跟着项目走，不同客户不会混在一起。
4. 打开模板后，右边可以换颜色、字体、宽度、间距和换页动画，再下载 HTML、PHP、Elementor 参考包、JSON，或复制说明给 AI。外部收进来的整页模板（documents）保留自己的样式，不能换色。
5. 按「收进项目」后，在「项目」里并排比较、写备注、填客户品牌、复制给客户看的链接。

项目只存在当前浏览器，可以下载备份再恢复。备份包含收藏、备注和客户品牌，不包含在预览里另外调的颜色和字体。客户链接只带项目名称、候选模板、品牌名称和颜色，不带备注和 Logo；客户选好后由客户自己用 WhatsApp 或文字发回来，网站没有后台通知。

以前的改动记录见 [模板执行记录](docs/TEMPLATE_UPGRADE_STATUS.md)。

## 本地维护

在项目根目录运行（需实际可用的 Python 环境）：

```powershell
py -X utf8 build/build.py
py -X utf8 build/build.py --serve
```

预览默认使用 http://localhost:8080；`--serve` 会先构建。有 PHP 时使用 PHP 服务，没有时走静态 fallback。不要双击 PHP 文件预览；先核对页面标题以避免端口指向其它站。

新增内容：先放 `_work/inbox/` → 检查来源与许可 → 分类和去重 → 导入 `library/` → 验收 → 构建。详细见 [内容工作流](docs/CONTENT_WORKFLOWS.md) 与 [格式规范](library/FORMAT.md)。目前没有网页端入库后台。

## Claude Code 与 Codex

共用项目规则在 [AGENTS.md](AGENTS.md)，Claude 入口 [CLAUDE.md](CLAUDE.md) 引用同一份文件，避免维护两套规则。

已配置 design-library MCP 时：搜索 → 阅读条目说明 → 获取或导出。依赖在 `mcp-server/requirements.txt`，入口 `mcp-server/server.py`；Claude 配置示例在 `mcp-server/.mcp.json.example`，Codex 按自身客户端配置注册。不安装 MCP 也可读本地 catalog 与条目文件。

提示词示例：「帮我找适合餐厅的模板，比较最相关的几个；读设计说明后导出到我指定的绝对路径，列出缺素材和使用限制。」

## GitHub 自动部署到 Hostinger（推荐）

push `main` 后，GitHub Actions 自动构建并检查网站，将 `public_html/` 的内容发布到 `deploy` 分支。Hostinger 连接 **deploy**，服务器目标目录为 **public_html**。首次 Actions 成功后才会出现 deploy 选项。

日常只改 main 的源文件，不手动维护 deploy，也不把生成的 public_html 提交到 main。设置与排错见 [GitHub 部署说明](docs/GITHUB_DEPLOYMENT.md)。Actions 成功代表分支已生成；Hostinger 的部署结果仍需查看面板和网站。

## 手动上传 Hostinger（备用）

`public_html/` 是生成输出，不能只改它而不改源文件。构建会重建输出并生成 `_work/upload/UPLOAD.md` 与待上传文件。差异依据上次已上传基线；没有基线时为全量，不等于所有文件都在本轮修改。

由用户核对清单并上传，保留 `.htaccess`。待删除项先核对；不要直接清空服务器目录。`build/deploy.py` 会实际联网上传，不是只生成部署包。

用户确认上传完成后才运行：

```powershell
py -X utf8 build/build.py --mark-uploaded
```

本地构建、GitHub push 和网站上线是三个不同动作。纯规则 / Markdown 更新无需上传 Hostinger。

## 阅读地图

| 文件 | 用途 |
|---|---|
| [STRUCTURE.md](STRUCTURE.md) | 文件职责，想改功能应去哪里 |
| [HOW_IT_WORKS.md](HOW_IT_WORKS.md) | 数据流、预览、导出、上传基线 |
| [docs/CONTENT_WORKFLOWS.md](docs/CONTENT_WORKFLOWS.md) | 各类内容入库、设计复用与验收 |
| [docs/WEBSITE_REVIEW.md](docs/WEBSITE_REVIEW.md) | 网站现状、问题证据与分阶段建议 |
| [library/FORMAT.md](library/FORMAT.md) | 内容文件格式 |
| [UPLOAD_LOG.md](UPLOAD_LOG.md) | 变更和上传交接记录 |

Elementor 下载包包含设定、提示词和 HTML 参考，**不是原生可导入 Kit**。受限资源只保留本地；收藏、下载或重新排版不会改变其许可条件。
