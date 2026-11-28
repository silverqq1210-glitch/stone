# ⚡ AgentRules Studio

> 一键生成并同步全套 AI Coding 规则与 MCP 配置，同时适配 **Claude Code (`CLAUDE.md`)**、**Codex (`AGENTS.md`)**、**Cursor (`.cursor/rules/project.mdc`)**、**GitHub Copilot (`.github/copilot-instructions.md`)** 与 **MCP (`mcp.json`)**。

[English README](./README_EN.md)

## 为什么做这个工具？

2026 年的日常开发往往同时切换多个 AI Coding Agent，每次新建仓库或切换工具都要重复手写并同步 `CLAUDE.md`、`AGENTS.md`、Cursor `.mdc` 和 `mcp.json`。**AgentRules Studio** 帮你 10 秒生成全套统一规范：

- **100% 纯前端本地运行**：零注册、零后端、零数据上传，直接托管在 GitHub Pages。
- **一次配置，五端同步**：同时输出 5 份主流 AI 编程工具配置文件。
- **附带零依赖 Python 3 CLI**：无需安装 Node.js 或第三方包，终端一条命令初始化项目。

## 快速开始

### 方式一：直接使用在线版（GitHub Pages）

打开本项目部署的 GitHub Pages 页面，选择技术栈、工程红线与 MCP Server，实时预览并一键复制或下载全部 5 个文件。

### 方式二：使用零依赖 Python 3 命令行

```bash
python3 cli/agentrules.py \
  --name my-saas-app \
  --stack nextjs \
  --lang zh \
  --mcps filesystem,github,fetch \
  --out ./my-saas-app
```

支持的技术栈：`nextjs`、`react`、`vue`、`python-fastapi`、`go`、`general`。

### 运行单元测试

```bash
python3 -m unittest discover -s tests -v
```

## 免费开源版 vs Pro 生产级行业套件

| 能力对比 | 免费开源版（本仓库） | AgentRules Pro 行业套件 |
| :--- | :---: | :---: |
| 在线可视化生成器 + Python CLI | ✅ | ✅ |
| 6 种通用技术栈基础模板 | ✅ | ✅ |
| 10 套生产级垂直行业完整规则包（Next.js SaaS / FastAPI AI / Vue3 / 微信小程序等） | — | ✅ |
| 多 Agent 四角色协作协议（架构师 → 开发 → 审查 → QA） | — | ✅ |
| 老项目防破坏重构 + OWASP 安全审计规则 + CI/CD 模板 | — | ✅ |
| 48 小时独立开发 MVP 上线 SOP 与防 AI 幻觉自检清单 | — | ✅ |

> 想省去反复调教 Prompt 和踩坑的时间？可以在页面底部的 Pro 入口获取完整套件（支持微信 / 支付宝，一次买断，持续更新）。

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源。欢迎提交 Issue 或 PR 补充更多技术栈预设！
