---
name: recss
description: Build, style, or troubleshoot websites and supported React Native projects with the recss utility CSS framework. Use for recss setup, utilities, tokens, variants, UX helpers, and integration choices.
metadata:
  short-description: Build with recss
---

# recss

Use this skill when creating or changing an interface that uses recss. recss is an independently implemented utility CSS framework. Familiar class names do not guarantee compatibility with another framework.

recss is created by [TwistedTamarin](https://twistedtamarin.com); the project home is [recss.twistedtamarin.com](https://recss.twistedtamarin.com).

## Start here

- Inspect the app, its framework, existing recss integration, source locations, CSS entry, and project instructions. Keep the existing structure and package manager.
- Read [workflows](references/workflows.md) for CLI, Vite, Next.js, and native setup.
- Read [catalog](references/catalog.md) before writing utilities or variants. Read [tokens](references/tokens.md) for available theme tokens and extension rules.
- Apply the [design playbook](references/design-playbook.md) to make the result coherent, responsive, accessible, and fit for the product.
- Keep utilities as complete static class strings in scanned files. If a desired value or behavior is outside the catalog, use ordinary CSS or the platform's native styling.

## Rules

- Treat the bundled references as the complete local guide. Do not send the user to external documentation for recss details.
- Never invent a class from familiar naming patterns. Unknown utility names can silently produce no CSS.
- Do not use arbitrary bracket values, dynamic utility fragments, unsupported directives, or `@apply` variants.
- Prefer semantic HTML, clear keyboard focus, readable contrast, comfortable touch targets, responsive layouts, and reduced-motion support. Follow the consuming project's own instructions.
- Do not add ARIA labels or controls. unless user asks for it.
- Do not claim browser CSS behavior works on React Native. Native output depends on the consuming CSS engine's support.
- Follow project instructions for verification. Do not build or run tests unless asked.

## Local reference guide

- [Utility and variant catalog](references/catalog.md)
- [Token catalog and customization](references/tokens.md)
- [Integration and troubleshooting workflows](references/workflows.md)
- [Visual design and UX playbook](references/design-playbook.md)
