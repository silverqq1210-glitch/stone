#!/usr/bin/env python3
"""
AgentRules Studio CLI (Zero-Dependency Python 3)
Generate unified CLAUDE.md, AGENTS.md, .cursor/rules/project.mdc,
.github/copilot-instructions.md, and mcp.json in one command.
"""

import argparse
import json
from pathlib import Path
from typing import Dict, List

STACK_PRESETS: Dict[str, Dict[str, object]] = {
    "nextjs": {
        "label": "Next.js (App Router + TypeScript + Tailwind CSS)",
        "commands": {
            "dev": "npm run dev",
            "build": "npm run build",
            "test": "npm test",
            "lint": "npm run lint",
        },
        "rules": [
            "Prefer React Server Components by default; add `'use client'` only when browser APIs or hooks are required.",
            "Validate all Route Handler and Server Action inputs with Zod before touching the database.",
            "Keep database queries and secret keys strictly inside server-only modules.",
        ],
    },
    "react": {
        "label": "React + Vite + TypeScript",
        "commands": {
            "dev": "npm run dev",
            "build": "npm run build",
            "test": "npm run test",
            "lint": "npm run lint",
        },
        "rules": [
            "Keep components small and composable; extract reusable state logic into custom hooks.",
            "Avoid unnecessary `useEffect` chains; derive values during render when possible.",
            "Use explicit TypeScript props interfaces and avoid unsafe type assertions.",
        ],
    },
    "vue": {
        "label": "Vue 3 + Pinia + TypeScript",
        "commands": {
            "dev": "npm run dev",
            "build": "npm run build",
            "test": "npm run test:unit",
            "lint": "npm run lint",
        },
        "rules": [
            "Use `<script setup lang=\"ts\">` and Composition API consistently across all SFCs.",
            "Mutate shared Pinia store state strictly via store actions.",
            "Define explicit `defineProps<T>()` and `defineEmits<T>()` contracts.",
        ],
    },
    "python-fastapi": {
        "label": "Python 3.11+ + FastAPI + Pydantic v2",
        "commands": {
            "dev": "uvicorn app.main:app --reload",
            "build": "python3 -m compileall app",
            "test": "pytest -q",
            "lint": "ruff check .",
        },
        "rules": [
            "Use Pydantic v2 models for request/response schemas and type-annotate every function.",
            "Never run blocking I/O inside `async def` endpoints.",
            "Keep route handlers thin and place business logic inside `services/`.",
        ],
    },
    "go": {
        "label": "Go 1.22+ (Clean Architecture)",
        "commands": {
            "dev": "go run ./cmd/server",
            "build": "go build ./...",
            "test": "go test -race ./...",
            "lint": "golangci-lint run",
        },
        "rules": [
            "Wrap returned errors with context (`fmt.Errorf(\"...: %w\", err)`); never ignore errors.",
            "Pass `context.Context` as the first parameter for I/O and database calls.",
            "Define small interfaces at the consumer side.",
        ],
    },
    "general": {
        "label": "General Software Project",
        "commands": {
            "dev": "# Add your dev command",
            "build": "# Add your build command",
            "test": "# Add your test command",
            "lint": "# Add your lint command",
        },
        "rules": [
            "Follow existing repository conventions before introducing new abstractions.",
            "Keep functions cohesive and single-purpose.",
            "Document non-obvious invariants directly beside the implementation.",
        ],
    },
}

MCP_TEMPLATES: Dict[str, Dict[str, object]] = {
    "filesystem": {"command": "npx", "args": ["-y", "@modelcontextprotocol/server-filesystem", "."]},
    "github": {
        "command": "npx",
        "args": ["-y", "@modelcontextprotocol/server-github"],
        "env": {"GITHUB_PERSONAL_ACCESS_TOKEN": "${GITHUB_PERSONAL_ACCESS_TOKEN}"},
    },
    "fetch": {"command": "uvx", "args": ["mcp-server-fetch"]},
    "postgres": {
        "command": "npx",
        "args": ["-y", "@modelcontextprotocol/server-postgres", "${DATABASE_URL}"],
    },
    "playwright": {"command": "npx", "args": ["-y", "@playwright/mcp@latest"]},
}

DEFAULT_GUARDRAILS = [
    "Enforce strict typing everywhere; never introduce untyped `any` without justification.",
    "Add or update unit tests for every bug fix or behavior change before finishing.",
    "Never hardcode API keys or credentials; sanitize untrusted inputs against SQLi/XSS.",
    "Keep diffs strictly scoped to the requested task; do not refactor unrelated files.",
]


def lang_directive(lang: str) -> str:
    if lang == "zh":
        return "Reply in Simplified Chinese (简体中文). Keep code, identifiers, and technical terms in English."
    if lang == "bilingual":
        return "Provide concise Chinese + English explanations for key architectural decisions."
    return "Reply and write documentation in clear, concise English."


def build_files(name: str, stack: str, lang: str, mcps: List[str]) -> Dict[str, str]:
    preset = STACK_PRESETS.get(stack, STACK_PRESETS["general"])
    commands = preset["commands"]
    rules_md = "\n".join(f"- {r}" for r in preset["rules"])
    guardrails_md = "\n".join(f"- {g}" for g in DEFAULT_GUARDRAILS)
    directive = lang_directive(lang)

    claude_md = f"""# CLAUDE.md — {name}

## Project Overview
- **Project**: `{name}`
- **Tech Stack**: {preset['label']}
- **Communication**: {directive}

## Common Commands
```bash
# Dev
{commands['dev']}

# Build
{commands['build']}

# Test
{commands['test']}

# Lint
{commands['lint']}
```

## Architecture & Stack Conventions
{rules_md}

## Engineering Guardrails
{guardrails_md}

## Verification Before Finishing
1. Run lint and unit tests and confirm zero regressions.
2. Summarize modified files and verification output concisely.
"""

    agents_md = f"""# AGENTS.md — {name}

Unified agent instructions compatible with Codex, OpenCode, and multi-agent coding workflows.

## Environment & Stack
- Stack: {preset['label']}
- Language Policy: {directive}

## Commands
- Dev: `{commands['dev']}`
- Build: `{commands['build']}`
- Test: `{commands['test']}`
- Lint: `{commands['lint']}`

## Coding Standards
{rules_md}

## Non-Negotiable Constraints
{guardrails_md}
"""

    cursor_mdc = f"""---
description: Core engineering rules for {name} ({preset['label']})
globs: ["**/*"]
alwaysApply: true
---

# {name} — Cursor Project Rules

## Language Policy
- {directive}

## Stack Best Practices
{rules_md}

## Guardrails
{guardrails_md}
"""

    copilot_md = f"""# GitHub Copilot Instructions — {name}

## Context
- Stack: {preset['label']}
- Language: {directive}

## Coding Guidelines
{rules_md}

## Review & Safety Checklist
{guardrails_md}
"""

    mcp_servers = {k: MCP_TEMPLATES[k] for k in mcps if k in MCP_TEMPLATES}
    mcp_json = json.dumps({"mcpServers": mcp_servers}, indent=2) + "\n"

    return {
        "CLAUDE.md": claude_md,
        "AGENTS.md": agents_md,
        ".cursor/rules/project.mdc": cursor_mdc,
        ".github/copilot-instructions.md": copilot_md,
        "mcp.json": mcp_json,
    }


def write_outputs(out_dir: Path, files: Dict[str, str]) -> List[Path]:
    written: List[Path] = []
    for rel_path, content in files.items():
        target = out_dir / rel_path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content, encoding="utf-8")
        written.append(target)
    return written


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate unified AI Coding rule files and mcp.json.")
    parser.add_argument("--name", default="my-awesome-app", help="Project name")
    parser.add_argument("--stack", default="nextjs", choices=sorted(STACK_PRESETS.keys()), help="Tech stack preset")
    parser.add_argument("--lang", default="zh", choices=["zh", "en", "bilingual"], help="Agent response language")
    parser.add_argument("--mcps", default="filesystem,github,fetch", help="Comma-separated MCP server keys")
    parser.add_argument("--out", default=".", help="Output directory")
    args = parser.parse_args()

    mcp_list = [m.strip() for m in args.mcps.split(",") if m.strip()]
    files = build_files(args.name, args.stack, args.lang, mcp_list)
    written = write_outputs(Path(args.out), files)
    for path in written:
        print(f"Generated: {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
