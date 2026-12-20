# recss utility and variant catalog

Use only patterns listed here. recss scans complete class strings and emits recognized rules; a plausible but unlisted name may silently emit nothing. Numeric scales use `--spacing` unless stated otherwise. The scale accepts decimal suffixes. Bracketed arbitrary values such as `w-[37px]` are unsupported.

## Layout and spacing

- Padding: `p`, `px`, `py`, `ps`, `pe`, `pt`, `pr`, `pb`, `pl` plus a numeric suffix.
- Margin: `m`, `mx`, `my`, `ms`, `me`, `mt`, `mr`, `mb`, `ml`; negative margins are supported.
- Gaps: `gap`, `gap-x`, `gap-y` plus a numeric suffix.
- Scroll spacing: `scroll-m`, `scroll-mx`, `scroll-my`, `scroll-ms`, `scroll-me`, `scroll-mt`, `scroll-mr`, `scroll-mb`, `scroll-ml`; and the corresponding `scroll-p` forms.
- Inset and offsets: `inset`, `inset-x`, `inset-y`, `start`, `end`, `top`, `right`, `bottom`, `left` plus scale values or accepted sizing keywords.
- Width and height: `w`, `h`, `min-w`, `max-w`, `min-h`, `max-h`, `size`. Numeric values use spacing scale; accepted keywords include `px`, `auto`, `full`, `screen`, `min`, `max`, `fit`, and viewport width/height forms `svw`, `lvw`, `dvw`, `svh`, `lvh`, `dvh` where applicable.
- Display: `block`, `inline-block`, `inline`, `flex`, `inline-flex`, `grid`, `inline-grid`, `contents`, `hidden`, `flow-root`.
- Position and visibility: `static`, `fixed`, `absolute`, `relative`, `sticky`; `visible`, `invisible`, `collapse`.

Negative scale values are supported for margins, scroll margins, `inset-*`, `inset-x`, `inset-y`, `start`, and `end`. Negative values are not supported for padding, gaps, top/right/bottom/left offsets, or width.

## Flex, grid, and alignment

- Flex direction: `flex-row`, `flex-row-reverse`, `flex-col`, `flex-col-reverse`; wrapping: `flex-wrap`, `flex-wrap-reverse`, `flex-nowrap`.
- Flex sizing: `flex-1`, `flex-auto`, `flex-initial`, `flex-none`, `grow`, `grow-0`, `shrink`, `shrink-0`.
- Alignment: `items-*`, `content-*`, `self-*`, `place-items-*`, `place-content-*`, `place-self-*` using documented CSS alignment values such as `start`, `end`, `center`, `baseline`, `stretch`, `between`, `around`, `evenly`, and `normal` where applicable. Centered place-alignment forms are supported.
- Grid: `grid-cols-N` and `grid-rows-N` accept integer N from 1 through 64; `grid-cols-none`, `grid-rows-none`, `grid-cols-subgrid`, `grid-rows-subgrid`; `grid-flow-row`, `grid-flow-col`, `grid-flow-dense`, `grid-flow-row-dense`, `grid-flow-col-dense`.
- Ordering: `order-N` plus supported named values.

## Typography

- Font family: `font-sans`, `font-serif`, `font-mono`, or a matching custom `--font-*` token.
- Size: `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl` through `text-12xl`, numeric `text-<n>` sizes using the shared spacing scale, or a matching custom `--text-*` token.
- Weight: `font-thin`, `font-extralight`, `font-light`, `font-normal`, `font-medium`, `font-semibold`, `font-bold`, `font-extrabold`, `font-black`, and token-backed values.
- Line height: `leading-none`, `leading-tight`, `leading-snug`, `leading-normal`, `leading-relaxed`, `leading-loose`, or matching token values.
- Tracking: `tracking-tighter`, `tracking-tight`, `tracking-normal`, `tracking-wide`, `tracking-wider`, `tracking-widest`, or a matching token.
- Additional type controls: font stretch, optical sizing and size adjustment; text alignment, indentation, wrapping, hyphenation and line clamping; decoration style, thickness and offset; case transformation and antialiasing.

## Color and backgrounds

Color utility prefixes are `bg`, `text`, `border`, `outline`, `decoration`, `accent`, `caret`, `fill`, and `stroke`. A color suffix must match a built-in or CSS-discovered `--color-*` token. Read [tokens](tokens.md) for all built-in color families.

Background controls include size, position, repeat, attachment, clip, and origin. Gradients use `from-*`, `via-*`, and `to-*` colors plus `bg-linear-to-t`, `bg-linear-to-tr`, `bg-linear-to-r`, `bg-linear-to-br`, `bg-linear-to-b`, `bg-linear-to-bl`, `bg-linear-to-l`, and `bg-linear-to-tl`.

## Borders, corners, effects, and motion

- Border widths: base/axis/sides support `0`, `2`, `4`, and `8`; side widths also support `1`. Styles: `solid`, `dashed`, `dotted`, `double`, `hidden`, `none`. Collapse: `border-collapse`, `border-separate`.
- Corners: `rounded-none`, `rounded-full`, token-backed `rounded-*`, and numeric `rounded-N` values that create/use `--radius-N` scale tokens.
- Outlines: `outline-none`, `outline-hidden`, `outline-solid`, `outline-dashed`, `outline-dotted`, `outline-double` plus token-backed widths/colors where supported.
- Shadows: `shadow-*`, `inset-shadow-*`, `drop-shadow-*`, and `text-shadow-*` with the tokens in [tokens](tokens.md).
- Filters: `blur-*`, `backdrop-blur-*`, brightness, contrast, grayscale, hue rotation, invert, saturate, sepia; plus drop-shadow.
- Geometry: `perspective-*`, `aspect-*`, `translate-*`, `scale-*`, `rotate-*`, `skew-*`, `opacity-N`, and `z-N`.
- Transitions: transition property, duration, delay, and easing utilities; animation names `animate-spin`, `animate-ping`, `animate-pulse`, `animate-bounce`.

## Interaction and miscellaneous

Scrolling and overscroll behavior, touch actions, resizing, whitespace, word breaking, hyphenation, table display/breaking, isolation, floats, clearing, and SVG fill/stroke are supported through named utility families. Use exact named values such as the documented overflow, touch-action, whitespace, break, table, float, and clear forms; check the current generator/catalog when the suffix is not listed here.

## UX helpers

- `ux-rounded`: computes direct child inner corner radii as outer radius minus adjacent border and padding, clamped to zero. Use it with recss rounded, padding, and border-width utilities so the generator knows the geometry. It cannot infer arbitrary CSS values. Corner style helpers are `corner-round` and `corner-squircle`.
- `ux-target`: gives a compact interactive control a minimum inline and block size of 2.75rem. Tune with `--ux-target-size`.
- `ux-anchor`: adds scroll clearance for a sticky header and a 1rem buffer. Tune with `--ux-header-block-size` and `--ux-anchor-gap`.
- `ux-stack`: lays out direct children with flex and a shared gap; tune `--ux-stack-gap`.
- `ux-safe-area`: adds logical page padding for device insets and a base spacing amount; tune `--ux-safe-area-padding`.
- `ux-motion`: reduces transition/animation duration and smooth scrolling under reduced-motion preference, including descendants.
- `ux-focus`: provides a high-contrast keyboard focus indicator, including forced-colors mode. Tune `--ux-focus-width`, `--ux-focus-offset`, and `--ux-focus-color`.
- `ux-break`: permits long links and identifiers to wrap.
- `ux-prose`: sets a readable measure, line-height, paragraph spacing, and heading spacing. Tune `--ux-prose-measure`, `--ux-prose-line-height`, `--ux-prose-paragraph-spacing`, and `--ux-prose-heading-spacing`.
- `ux-scroll`: creates bounded scrolling with containment and scrollbar gutter. Tune `--ux-scroll-max-block-size`.
- `ux-truncate`: sets minimum inline size, overflow clipping, and ellipsis.

## Variants

- States: `hover`, `focus`, `focus-visible`, `focus-within`, `active`, `visited`, `target`, `enabled`, `disabled`, `checked`, `indeterminate`, `required`, `optional`, `valid`, `invalid`, `read-only`, `read-write`, `placeholder-shown`, `autofill`, `first`, `last`, `only`, `odd`, `even`, `first-of-type`, `last-of-type`, `only-of-type`, `empty`, `root`, `open`, `before`, `after`, `marker`, `selection`, `file`, `placeholder`, `backdrop`.
- Named state variants: `aria-*`, `data-*`, `has-*`, `not-*`, `in-*`, and supported nth-child forms. These style existing project markup; do not add ARIA labels or controls.
- Responsive: `sm`, `md`, `lg`, `xl`, `2xl`, using built-in literal media thresholds. CSS variables named `--breakpoint-*` do not change these thresholds.
- Dark theme: `dark:` applies under an ancestor with `data-theme="dark"`. Selected built-in tokens also switch under `:root[data-theme="dark"]`. There is no system-preference dark variant.
- Group and peer: named `group-*` and `peer-*` state variants for hover, focus, active, checked, disabled, and named aria/data states.
- Media preferences: reduced motion, contrast, orientation, pointer, forced colors, inverted colors, scripting, and print variants.
- Containers and features: named `@sm`, `@md`, `@lg`, `@max-md` container variants and `supports-*` variants.

Raw or bracketed selectors and arbitrary variants are unsupported. `@apply` accepts plain utilities only, without variants.

## Scanner and CSS boundaries

The source scanner reads `.astro`, `.html`, `.htm`, `.js`, `.jsx`, `.php`, `.svelte`, `.ts`, `.tsx`, and `.vue` as text. It does not evaluate expressions. Keep each complete class string in scanned source; a fragment such as `` `bg-${tone}-600` `` cannot be inferred. There is no safelist option.

Hidden entries and `.git`, `.recss`, `_reference`, `target`, `dist`, and `node_modules` directories are ignored. CSS token scanning discovers custom property names and `@apply` utility names. It does not turn arbitrary custom properties into new utility families.

Unsupported syntax includes bracketed arbitrary values, JS configs/plugin APIs/runtime style injection, `@utility`, `@variant`, `@source`, `theme()`, `--spacing()`, and `--alpha()`. Use regular CSS for a one-off value or unsupported styling. Unknown class names can silently produce no CSS; unknown utilities in `@apply` produce an error.

## Output targets

Web CSS includes reset, theme, base, utilities, and app cascade layers and uses current browser features such as nesting, logical properties, OKLCH, and container queries. The documented target baseline is Chrome/Edge 132+, Firefox 134+, and Safari/iOS 18.3+; this is a target policy, not proof every rule was tested in each browser.

Native output omits browser reset/base rules and cascade layers. It relies on the consuming CSS engine mapping generated selectors and declarations to native styles. A generated CSS rule does not guarantee a native visual effect.
