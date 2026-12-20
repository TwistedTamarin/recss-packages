# recss support boundaries

This reference summarizes scanning and platform limits. For exact utilities and tokens, use the local [utility and variant catalog](catalog.md) and [token catalog](tokens.md).

## Scanning model

- The scanner reads source text in `.astro`, `.html`, `.htm`, `.js`, `.jsx`, `.php`, `.svelte`, `.ts`, `.tsx`, and `.vue` files. It does not parse HTML/JSX or evaluate expressions.
- It follows ignore rules, skips hidden entries and directories named `.git`, `_reference`, `target`, `dist`, and `node_modules`.
- Complete class strings can be discovered anywhere in these files, including string constants and conditional branches. Dynamically assembled names such as `` `bg-${color}-600` `` cannot be inferred. There is no safelist option.
- CSS scanning is separate: it finds custom property names and `@apply` utilities in project CSS. The docs directory is excluded from CSS token discovery.
- The CSS class scanner only emits rules for recognized names. An unknown class can remain in markup without an obvious CLI error, so check the generated output if a style is absent.

## Syntax exclusions

Do not suggest or generate:

- Bracketed arbitrary utilities such as `w-[37px]`, `gap-[3px]`, or `bg-[#123456]`.
- Arbitrary variants, raw selectors in class names, or framework-specific dynamic evaluation.
- Tailwind/other framework JavaScript config, plugin APIs, or runtime style injection.
- Unsupported directives/functions including `@utility`, `@variant`, `@source`, `theme()`, `--spacing()`, and `--alpha()`.
- A made-up class based solely on a familiar naming convention. Unknown token suffixes do not cause recss to guess values.

For one-off values use standard CSS. For repeated values, define an appropriate CSS token when the needed utility family supports it. A numeric class like `gap-42` is scale-based (`42 * --spacing`), not a raw pixel value.

## Utility and variant coverage

The local [utility and variant catalog](catalog.md) lists the supported utility families, variants, and `ux-*` helpers. Treat unlisted patterns as unsupported. Familiar syntax does not guarantee compatibility with another framework.

Viewport breakpoints currently documented are `sm`, `md`, `lg`, `xl`, and `2xl`, using built-in literal media-query values. Changing a `--breakpoint-*` CSS variable does not change those media-query thresholds. `dark:` uses an ancestor with `data-theme="dark"`, and selected dark token values are emitted under `:root[data-theme="dark"]`; system-preference dark mode is not implemented.

The catalog includes state, media/preference, group/peer, named container, and `supports-*` variants. Raw bracketed variants and arbitrary selectors remain unsupported. `@apply` is narrower: only plain utilities are accepted inside it.

## CSS and browser behavior

The web build emits standalone CSS in cascade layers and does not transform project CSS for older browsers. The documented target baseline is Chrome/Edge 132+, Firefox 134+, and Safari/iOS 18.3+; this is a target policy, not proof every rule was tested across all listed versions. Newer browser features include cascade layers, nesting, logical properties, OKLCH, and container queries.

The generated web reset and base rules are retained as complete blocks. Utility selectors and referenced built-in token values are tree-shaken. Project CSS itself stays in the app stylesheet; it is not copied into generated output.

## Native behavior

Native target output omits browser reset/base rules and cascade layers. `@recss/native` is an adapter to `react-native-css`, not a runtime recss parser or a guarantee of CSS-to-native parity. Pseudo-elements, filters, browser-only layout properties, and unsupported selectors may have no native effect. Inspect the current engine compatibility and package version pairing before relying on them.

## Product and release status

Check the consuming project's installed package version and available platform binaries before suggesting a new install or upgrade. Do not assume a package or executable is published for every platform.
