# ⚡ AgentRules Studio

> Generate and sync unified AI Coding rules and MCP configurations in seconds for **Claude Code (`CLAUDE.md`)**, **Codex (`AGENTS.md`)**, **Cursor (`.cursor/rules/project.mdc`)**, **GitHub Copilot (`.github/copilot-instructions.md`)**, and **MCP (`mcp.json`)**.

[简体中文](./README.md)

## Features

- **100% Client-Side & Privacy-First**: Runs entirely in your browser with zero backend, zero login, and zero tracking.
- **5 Configs from One Form**: Generate consistent rules across Claude Code, Codex, Cursor, GitHub Copilot, and MCP.
- **Zero-Dependency Python 3 CLI**: Initialize any repo from the terminal without Node.js or third-party packages.

## Quick Start (CLI)

```bash
python3 cli/agentrules.py \
  --name my-saas-app \
  --stack nextjs \
  --lang en \
  --mcps filesystem,github,fetch \
  --out ./my-saas-app
```

Run tests:

```bash
python3 -m unittest discover -s tests -v
```

## License

MIT © 2026 AgentRules Studio
