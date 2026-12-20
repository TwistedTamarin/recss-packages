# recss tokens

Tokens are CSS custom properties. Prefer a named token when a design value repeats. Utilities usually refer to these variables, while the app stylesheet owns their values. recss does not load a JavaScript configuration file or guess utility behavior from arbitrary variable names.

## Color tokens

The built-in palette provides these families at every shade `50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900`, and `950`:

`amber`, `blue`, `cyan`, `emerald`, `fuchsia`, `gray`, `green`, `indigo`, `lime`, `mauve`, `mist`, `neutral`, `olive`, `orange`, `pink`, `purple`, `red`, `rose`, `sky`, `slate`, `stone`, `taupe`, `teal`, `violet`, `yellow`, `zinc`.

For example, `--color-blue-600` enables `bg-blue-600`, `text-blue-600`, and other supported color-prefixed utilities. The standalone palette colors are `--color-black` and `--color-white`.

Semantic built-ins:

- `--color-canvas`: page background.
- `--color-paper`: raised surface background.
- `--color-ink`: primary text and icon color.
- `--color-ink-muted`: secondary text color.
- `--color-line`: borders and dividers.

Selected semantic colors change under `:root[data-theme="dark"]`. The `dark:` variant also scopes utilities under an ancestor with `data-theme="dark"`; it does not follow the OS preference automatically.

To add a project color, declare a matching property in scanned CSS:

```css
@layer theme {
  :root {
    --color-brand-50: oklch(0.98 0.02 255);
    --color-brand-600: oklch(0.55 0.19 255);
  }
}
```

Those property names allow matching color utilities such as `bg-brand-600` and `text-brand-600`. Choose accessible foreground/background pairs and define the shades the UI actually uses. A non-color token cannot create a color utility, and a color value does not create unrelated utility families.

## Spacing and radius

- `--spacing` defaults to `0.25rem`. Numeric padding, margin, gap, sizing, positioning, scroll spacing, and related scale utilities multiply their suffix by this value. Decimal suffixes are accepted. For example, with the default token, `gap-3` is `0.75rem`.
- Numeric `rounded-N` values extend/use `--radius-N` values based on the spacing scale. Named radii are `--radius`, `--radius-xs`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`, `--radius-2xl`, `--radius-3xl`, `--radius-4xl`, and `--radius-full`.
- `--corner-shape` is the corner-shape token used by corner style utilities such as `corner-round` and `corner-squircle`.

## Font and type tokens

- Families: `--font-sans`, `--font-serif`, `--font-mono`.
- Default stack settings: `--default-font-family`, `--default-font-feature-settings`, `--default-font-variation-settings`, `--default-mono-font-family`, `--default-mono-font-feature-settings`, `--default-mono-font-variation-settings`.
- Weight: `--font-weight-thin`, `--font-weight-extralight`, `--font-weight-light`, `--font-weight-normal`, `--font-weight-medium`, `--font-weight-semibold`, `--font-weight-bold`, `--font-weight-extrabold`, `--font-weight-black`.
- Optical and size behavior: `--font-optical-sizing`, `--font-size-adjust`.
- Text sizes: `--text-xs`, `--text-sm`, `--text-base`, `--text-lg`, `--text-xl`, `--text-2xl`, `--text-3xl`, `--text-4xl`, `--text-5xl`, `--text-6xl`, `--text-7xl`, `--text-8xl`, `--text-9xl`, `--text-10xl`, `--text-11xl`, `--text-12xl`. Each size has a paired `--text-<size>--line-height` token (for example `--text-base--line-height`). Numeric `text-<n>` sizes use the shared `--spacing` scale, so `text-200` produces `calc(var(--spacing) * 200)` (50rem by default).
- Leading: `--leading-tight`, `--leading-snug`, `--leading-normal`, `--leading-relaxed`, `--leading-loose`.
- Tracking: `--tracking-tighter`, `--tracking-tight`, `--tracking-normal`, `--tracking-wide`, `--tracking-wider`, `--tracking-widest`.

## Layout and viewport tokens

- Aspect: `--aspect-video`.
- Breakpoint tokens: `--breakpoint-sm`, `--breakpoint-md`, `--breakpoint-lg`, `--breakpoint-xl`, `--breakpoint-2xl`. Responsive variants currently use built-in literal media thresholds; changing these variables does not move those variant thresholds.
- Container widths: `--container-3xs`, `--container-2xs`, `--container-xs`, `--container-sm`, `--container-md`, `--container-lg`, `--container-xl`, `--container-2xl`, `--container-3xl`, `--container-4xl`, `--container-5xl`, `--container-6xl`, `--container-7xl`.
- Content widths: `--max-width-content`, `--max-width-prose`.

## Shadows, filters, perspective, timing, animation

- Shadows: `--shadow-2xs`, `--shadow-xs`, `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-xl`, `--shadow-2xl`, `--shadow-card`, `--shadow-inner`, and `--shadow`.
- Inset shadows: `--inset-shadow-2xs`, `--inset-shadow-xs`, `--inset-shadow-sm`.
- Drop shadows: `--drop-shadow-xs`, `--drop-shadow-sm`, `--drop-shadow-md`, `--drop-shadow-lg`, `--drop-shadow-xl`, `--drop-shadow-2xl`, and `--drop-shadow`.
- Blur: `--blur-xs`, `--blur-sm`, `--blur-md`, `--blur-lg`, `--blur-xl`, `--blur-2xl`, `--blur-3xl`, and `--blur`.
- Perspective: `--perspective-near`, `--perspective-normal`, `--perspective-midrange`, `--perspective-dramatic`, `--perspective-distant`.
- Easing: `--ease-in`, `--ease-out`, `--ease-in-out`, `--default-transition-duration`, `--default-transition-timing-function`.
- Animation: `--animate-spin`, `--animate-ping`, `--animate-pulse`, `--animate-bounce`.
- Text shadows: `--text-shadow-2xs`, `--text-shadow-xs`, `--text-shadow-sm`, `--text-shadow-md`, `--text-shadow-lg`.

## UX helper variables

Helpers read these project-level values; declare them in the consuming CSS when tuning a helper:

- `ux-target`: `--ux-target-size` (default minimum is 2.75rem in both logical dimensions).
- `ux-anchor`: `--ux-header-block-size`, `--ux-anchor-gap` (default gap is 1rem).
- `ux-stack`: `--ux-stack-gap`.
- `ux-safe-area`: `--ux-safe-area-padding`.
- `ux-focus`: `--ux-focus-width`, `--ux-focus-offset`, `--ux-focus-color`.
- `ux-prose`: `--ux-prose-measure`, `--ux-prose-line-height`, `--ux-prose-paragraph-spacing`, `--ux-prose-heading-spacing`.
- `ux-scroll`: `--ux-scroll-max-block-size`.

## Customization patterns

Keep custom values in ordinary CSS. The scanner discovers custom property names from CSS in the project root and can then generate matching utilities for supported families.

```css
@layer theme {
  :root {
    --color-canvas: oklch(0.98 0.01 250);
    --color-ink: oklch(0.2 0.02 250);
    --color-brand-600: oklch(0.55 0.19 255);
    --spacing: 0.25rem;
    --radius-md: 0.5rem;
  }

  :root[data-theme="dark"] {
    --color-canvas: oklch(0.16 0.015 250);
    --color-ink: oklch(0.96 0.01 250);
  }
}
```

Define the variables in a scanned stylesheet, and ensure the stylesheet itself is loaded by the app. CSS token discovery does not copy your token values into generated framework CSS. For unsupported one-off values, write a normal CSS rule instead of inventing an arbitrary class.
