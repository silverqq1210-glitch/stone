(function () {
  const cfg = Object.assign(
    {
      githubRepoUrl: "https://github.com/silverqq1210-glitch/stone",
      contactEmail: "silverqq1210@gmail.com",
      proPriceDisplay: "¥39",
      proOriginalPriceDisplay: "¥99"
    },
    window.AGENTRULES_CONFIG || {}
  );
  let currentLang = cfg.defaultLang || "zh";
  let activeTab = "claude";

  const I18N = {
    zh: {
      heroTitle: "一键生成全套 AI Coding 规则与 MCP 配置",
      heroSub: "同时适配 Claude Code (CLAUDE.md)、Cursor (.mdc)、Codex (AGENTS.md)、GitHub Copilot 与 MCP Server。纯浏览器本地运行，零注册、零上传、免费开源。",
      configTitle: "1. 选择你的项目配置",
      labelProjectName: "项目名称",
      labelStack: "核心技术栈",
      labelAgentLang: "AI 注释与回复语言",
      labelGuardrails: "工程红线与规范（可多选）",
      gStrictTypes: "严格类型检查（禁止 any / 未类型化参数）",
      gUnitTests: "修改逻辑必须附带单元测试",
      gSecurity: "严禁硬编码密钥与 SQL/XSS 注入",
      gSmallDiff: "最小化改动原则（不顺手重构无关代码）",
      gPlanFirst: "复杂任务先输出修改计划再写代码",
      gCommits: "强制 Conventional Commits 提交规范",
      labelMcp: "预置 MCP Server（生成 mcp.json）",
      labelCustomNotes: "自定义补充规则（可选）",
      btnDownloadAll: "一键下载全套配置文件（5 个文件）",
      previewTitle: "2. 实时预览与复制",
      btnCopy: "复制当前文件",
      btnDownloadOne: "下载当前文件",
      cliTitle: "喜欢命令行？零依赖 Python CLI 一键初始化",
      cliSub: "无需安装 Node.js 或任何第三方包，下载仓库后一条命令直接在项目根目录生成全部配置。",
      proBadge: "🔥 进阶变现推荐 · 支持微信 / 支付宝",
      proTitle: "AgentRules Pro 生产级行业规则套件（10 套完整模板）",
      proDesc: "基础生成器永久免费开源。如果你不想从零踩坑，直接拿走我们打磨好的 10 套生产级垂直场景规则包、多 Agent 协作拆解协议、安全审计清单与 CI/CD 模板，复制进项目即用。",
      proPriceNote: "一次买断 · 永久免费更新 · 付款后自动发货",
      proBuyCta: "立即获取 Pro 套件（微信 / 支付宝）",
      sponsorCta: "免费工具帮到你了？请作者喝杯咖啡 ☕",
      copied: "已复制到剪贴板 ✓",
      downloaded: "已触发下载 ✓"
    },
    en: {
      heroTitle: "Generate Unified AI Coding Rules & MCP Configs in Seconds",
      heroSub: "Sync CLAUDE.md (Claude Code), AGENTS.md (Codex), .cursor/rules/*.mdc (Cursor), GitHub Copilot Instructions, and mcp.json. 100% client-side and open source.",
      configTitle: "1. Configure Your Project",
      labelProjectName: "Project Name",
      labelStack: "Tech Stack",
      labelAgentLang: "Agent Response & Comment Language",
      labelGuardrails: "Engineering Guardrails",
      gStrictTypes: "Strict typing (no `any` or untyped params)",
      gUnitTests: "Require unit tests for logic changes",
      gSecurity: "No hardcoded secrets; prevent SQLi/XSS",
      gSmallDiff: "Minimal diff discipline (no unrequested refactors)",
      gPlanFirst: "Output a concise plan before complex edits",
      gCommits: "Enforce Conventional Commits",
      labelMcp: "Preset MCP Servers (mcp.json)",
      labelCustomNotes: "Custom Project Rules (Optional)",
      btnDownloadAll: "Download All 5 Config Files",
      previewTitle: "2. Live Preview & Export",
      btnCopy: "Copy Current File",
      btnDownloadOne: "Download File",
      cliTitle: "Prefer the Terminal? Zero-Dependency Python CLI",
      cliSub: "No Node.js or external packages needed. Generate all 5 config files directly in your repo root with one command.",
      proBadge: "🔥 Production Templates · One-Time Purchase",
      proTitle: "AgentRules Pro Pack (10 Production-Ready Workflows)",
      proDesc: "The generator is MIT open source forever. Upgrade to get 10 battle-tested vertical rule packs, multi-agent handoff protocols, security audit rules, and CI/CD templates.",
      proPriceNote: "One-time purchase · Lifetime updates · Instant delivery",
      proBuyCta: "Get the Pro Pack",
      sponsorCta: "Saved you time? Buy the author a coffee ☕",
      copied: "Copied to clipboard ✓",
      downloaded: "Download started ✓"
    }
  };

  const STACK_PRESETS = {
    nextjs: {
      label: "Next.js (App Router + TypeScript + Tailwind CSS)",
      commands: {
        dev: "npm run dev",
        build: "npm run build",
        test: "npm test",
        lint: "npm run lint"
      },
      rules: [
        "Prefer React Server Components by default; add `'use client'` only when browser APIs, hooks, or event handlers are required.",
        "Validate all Route Handler and Server Action inputs with Zod before touching the database.",
        "Keep database queries and secret keys strictly inside server-only modules."
      ]
    },
    react: {
      label: "React + Vite + TypeScript",
      commands: {
        dev: "npm run dev",
        build: "npm run build",
        test: "npm run test",
        lint: "npm run lint"
      },
      rules: [
        "Keep components small, composable, and free of business-logic side effects; extract reusable logic into custom hooks.",
        "Avoid unnecessary `useEffect` chains; derive state during render whenever possible.",
        "Use strict TypeScript props interfaces and avoid type assertions (`as`) unless validated."
      ]
    },
    vue: {
      label: "Vue 3 + Pinia + TypeScript",
      commands: {
        dev: "npm run dev",
        build: "npm run build",
        test: "npm run test:unit",
        lint: "npm run lint"
      },
      rules: [
        "Use `<script setup lang=\"ts\">` and Composition API consistently across all SFCs.",
        "Keep Pinia stores focused on shared domain state; avoid mutating store state from outside actions.",
        "Define explicit `defineProps<T>()` and `defineEmits<T>()` contracts for every component."
      ]
    },
    "python-fastapi": {
      label: "Python 3.11+ + FastAPI + Pydantic v2",
      commands: {
        dev: "uvicorn app.main:app --reload",
        build: "python3 -m compileall app",
        test: "pytest -q",
        lint: "ruff check ."
      },
      rules: [
        "Use Pydantic v2 models for all request/response schemas and explicit type annotations on every function.",
        "Never run blocking I/O inside `async def` endpoints; use async drivers or offload to worker threads.",
        "Keep route handlers thin and isolate business logic inside `services/` modules."
      ]
    },
    "node-express": {
      label: "Node.js + Express/NestJS + TypeScript",
      commands: {
        dev: "npm run dev",
        build: "npm run build",
        test: "npm test",
        lint: "npm run lint"
      },
      rules: [
        "Validate all request params, query strings, and bodies at the boundary before entering controllers.",
        "Handle async errors centrally via error-handling middleware; never swallow rejected promises.",
        "Use structured JSON logging and never log tokens, passwords, or PII."
      ]
    },
    go: {
      label: "Go 1.22+ (Clean Architecture)",
      commands: {
        dev: "go run ./cmd/server",
        build: "go build ./...",
        test: "go test -race ./...",
        lint: "golangci-lint run"
      },
      rules: [
        "Always check and wrap returned errors with context (`fmt.Errorf(\"...: %w\", err)`); never ignore errors silently.",
        "Pass `context.Context` as the first parameter for all I/O, RPC, and database operations.",
        "Keep interfaces small and defined at the consumer side rather than the implementation side."
      ]
    },
    general: {
      label: "General Software Project",
      commands: {
        dev: "# Add your local dev command",
        build: "# Add your build command",
        test: "# Add your test command",
        lint: "# Add your lint command"
      },
      rules: [
        "Follow existing project directory conventions and naming styles before introducing new abstractions.",
        "Keep functions cohesive and single-purpose; prefer clarity over clever one-liners.",
        "Document non-obvious invariants and edge cases directly where the constraint lives."
      ]
    }
  };

  const GUARDRAIL_TEXT = {
    "strict-types": "Enforce strict typing everywhere; never introduce untyped `any` or silence compiler/type errors without justification.",
    "unit-tests": "Add or update unit tests for every bug fix or behavior change, and run the test suite before declaring completion.",
    "security": "Never hardcode API keys, tokens, or credentials; parameterize all queries and sanitize untrusted inputs against XSS/SQLi.",
    "small-diff": "Keep diffs strictly scoped to the requested task; do not reformat or refactor unrelated files.",
    "plan-first": "For multi-file or architectural changes, present a brief step-by-step plan and wait for confirmation before editing.",
    "conventional-commits": "Format commit messages and PR titles using Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`)."
  };

  const MCP_TEMPLATES = {
    filesystem: {
      command: "npx",
      args: ["-y", "@modelcontextprotocol/server-filesystem", "."]
    },
    github: {
      command: "npx",
      args: ["-y", "@modelcontextprotocol/server-github"],
      env: { GITHUB_PERSONAL_ACCESS_TOKEN: "${GITHUB_PERSONAL_ACCESS_TOKEN}" }
    },
    fetch: {
      command: "uvx",
      args: ["mcp-server-fetch"]
    },
    postgres: {
      command: "npx",
      args: ["-y", "@modelcontextprotocol/server-postgres", "${DATABASE_URL}"]
    },
    playwright: {
      command: "npx",
      args: ["-y", "@playwright/mcp@latest"]
    }
  };

  const FILE_PATHS = {
    claude: "CLAUDE.md",
    agents: "AGENTS.md",
    cursor: ".cursor/rules/project.mdc",
    copilot: ".github/copilot-instructions.md",
    mcp: "mcp.json"
  };

  function getState() {
    const projectName = (document.getElementById("projectName").value || "my-project").trim();
    const stackKey = document.getElementById("techStack").value;
    const responseLang = document.getElementById("responseLang").value;
    const guardrails = Array.from(document.querySelectorAll('input[name="guardrail"]:checked')).map((el) => el.value);
    const mcps = Array.from(document.querySelectorAll('input[name="mcp"]:checked')).map((el) => el.value);
    const customNotes = document.getElementById("customNotes").value.trim();
    return { projectName, stackKey, responseLang, guardrails, mcps, customNotes };
  }

  function langDirective(responseLang) {
    if (responseLang === "zh") return "Reply in Simplified Chinese (简体中文). Keep code, identifiers, and technical terms in English.";
    if (responseLang === "bilingual") return "Provide concise Chinese + English explanations for key architectural decisions.";
    return "Reply and write documentation in clear, concise English.";
  }

  function generateFiles(state) {
    const preset = STACK_PRESETS[state.stackKey] || STACK_PRESETS.general;
    const guardrailLines = state.guardrails.map((g) => `- ${GUARDRAIL_TEXT[g]}`).join("\n") || "- Keep changes clean, tested, and easy to review.";
    const stackLines = preset.rules.map((r) => `- ${r}`).join("\n");
    const customSection = state.customNotes ? `\n## Project-Specific Rules\n${state.customNotes}\n` : "";

    const claudeMd = `# CLAUDE.md — ${state.projectName}

## Project Overview
- **Project**: \`${state.projectName}\`
- **Tech Stack**: ${preset.label}
- **Communication**: ${langDirective(state.responseLang)}

## Common Commands
\`\`\`bash
# Dev
${preset.commands.dev}

# Build
${preset.commands.build}

# Test
${preset.commands.test}

# Lint
${preset.commands.lint}
\`\`\`

## Architecture & Stack Conventions
${stackLines}

## Engineering Guardrails
${guardrailLines}
${customSection}
## Verification Before Finishing
1. Run lint and unit tests and confirm zero regressions.
2. Summarize modified files and verification output concisely.
`;

    const agentsMd = `# AGENTS.md — ${state.projectName}

This repository uses unified agent instructions compatible with Codex, OpenCode, and multi-agent coding tools.

## Environment & Stack
- Stack: ${preset.label}
- Language Policy: ${langDirective(state.responseLang)}

## Build & Verification Commands
- Dev: \`${preset.commands.dev}\`
- Build: \`${preset.commands.build}\`
- Test: \`${preset.commands.test}\`
- Lint: \`${preset.commands.lint}\`

## Coding Standards
${stackLines}

## Non-Negotiable Constraints
${guardrailLines}
${customSection}`;

    const cursorMdc = `---
description: Core engineering rules for ${state.projectName} (${preset.label})
globs: ["**/*"]
alwaysApply: true
---

# ${state.projectName} — Cursor Project Rules

## Language Policy
- ${langDirective(state.responseLang)}

## Stack Best Practices
${stackLines}

## Guardrails
${guardrailLines}
${customSection}`;

    const copilotMd = `# GitHub Copilot Instructions — ${state.projectName}

## Context
- Stack: ${preset.label}
- Language: ${langDirective(state.responseLang)}

## Coding Guidelines
${stackLines}

## Review & Safety Checklist
${guardrailLines}
${customSection}`;

    const mcpServers = {};
    state.mcps.forEach((key) => {
      if (MCP_TEMPLATES[key]) {
        mcpServers[key] = MCP_TEMPLATES[key];
      }
    });
    const mcpJson = JSON.stringify({ mcpServers }, null, 2) + "\n";

    return {
      claude: claudeMd,
      agents: agentsMd,
      cursor: cursorMdc,
      copilot: copilotMd,
      mcp: mcpJson
    };
  }

  function render() {
    const files = generateFiles(getState());
    document.getElementById("codePreview").textContent = files[activeTab];
    document.getElementById("filePathDisplay").textContent = FILE_PATHS[activeTab];
  }

  function applyI18n() {
    const dict = I18N[currentLang] || I18N.zh;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  }

  function downloadFile(filename, content) {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function showStatus(msg) {
    const el = document.getElementById("copyStatus");
    el.textContent = msg;
    setTimeout(() => {
      el.textContent = "";
    }, 2000);
  }

  function initLinks() {
    document.getElementById("githubLink").href = cfg.githubRepoUrl || "#";
    if (cfg.proPriceDisplay) document.getElementById("proPrice").textContent = cfg.proPriceDisplay;
    if (cfg.proOriginalPriceDisplay) document.getElementById("proOriginalPrice").textContent = cfg.proOriginalPriceDisplay;
    const emailEl = document.getElementById("contactEmailDisplay");
    if (emailEl && cfg.contactEmail) emailEl.textContent = cfg.contactEmail;
  }

  function openPayModal(mode) {
    const modal = document.getElementById("payModal");
    const titleEl = document.getElementById("payModalTitle");
    const subEl = document.getElementById("payModalSub");
    const deliveryBox = document.getElementById("deliveryBox");
    if (!modal) return;

    if (mode === "sponsor") {
      titleEl.textContent = currentLang === "zh" ? "请作者喝杯咖啡 ☕" : "Buy the Author a Coffee ☕";
      subEl.textContent = currentLang === "zh"
        ? "感谢支持开源！金额随意，你的鼓励是我们持续维护的最大动力。"
        : "Thanks for supporting open source! Any amount helps keep this tool free.";
      deliveryBox.style.display = "none";
    } else {
      const price = cfg.proPriceDisplay || "¥39";
      titleEl.textContent = currentLang === "zh"
        ? `获取 AgentRules Pro 行业套件（${price}）`
        : `Get AgentRules Pro Pack (${price})`;
      subEl.textContent = currentLang === "zh"
        ? "扫码支付后，我们将把完整 10 套生产级模板压缩包发送至你的邮箱"
        : "Scan to pay, then leave your email in the note or send a screenshot for delivery.";
      deliveryBox.style.display = "block";
    }
    modal.hidden = false;
  }

  function closePayModal() {
    const modal = document.getElementById("payModal");
    if (modal) modal.hidden = true;
  }

  function bindEvents() {
    document.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
        btn.classList.add("active");
        activeTab = btn.getAttribute("data-target");
        render();
      });
    });

    ["projectName", "techStack", "responseLang", "customNotes"].forEach((id) => {
      document.getElementById(id).addEventListener("input", render);
      document.getElementById(id).addEventListener("change", render);
    });

    document.querySelectorAll('input[name="guardrail"], input[name="mcp"]').forEach((el) => {
      el.addEventListener("change", render);
    });

    document.getElementById("copyBtn").addEventListener("click", async () => {
      const files = generateFiles(getState());
      await navigator.clipboard.writeText(files[activeTab]);
      showStatus((I18N[currentLang] || I18N.zh).copied);
    });

    document.getElementById("downloadOneBtn").addEventListener("click", () => {
      const files = generateFiles(getState());
      const basename = FILE_PATHS[activeTab].split("/").pop();
      downloadFile(basename, files[activeTab]);
      showStatus((I18N[currentLang] || I18N.zh).downloaded);
    });

    document.getElementById("downloadAllBtn").addEventListener("click", () => {
      const files = generateFiles(getState());
      Object.keys(files).forEach((key, idx) => {
        const basename = FILE_PATHS[key].split("/").pop();
        setTimeout(() => downloadFile(basename, files[key]), idx * 180);
      });
      showStatus((I18N[currentLang] || I18N.zh).downloaded);
    });

    document.getElementById("langToggle").addEventListener("click", () => {
      currentLang = currentLang === "zh" ? "en" : "zh";
      applyI18n();
    });

    document.getElementById("proBuyBtn").addEventListener("click", () => openPayModal("pro"));
    document.getElementById("sponsorBtn").addEventListener("click", () => openPayModal("sponsor"));
    document.getElementById("payModalClose").addEventListener("click", closePayModal);
    document.getElementById("payModal").addEventListener("click", (e) => {
      if (e.target.id === "payModal") closePayModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePayModal();
    });

    document.getElementById("copyEmailBtn").addEventListener("click", async () => {
      const email = cfg.contactEmail || "your-email@example.com";
      await navigator.clipboard.writeText(email);
      const statusEl = document.getElementById("emailCopyStatus");
      statusEl.textContent = currentLang === "zh" ? "邮箱已复制 ✓" : "Email copied ✓";
      setTimeout(() => {
        statusEl.textContent = "";
      }, 2000);
    });
  }

  initLinks();
  applyI18n();
  bindEvents();
  render();
})();
