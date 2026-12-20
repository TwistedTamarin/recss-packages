# recss workflows

Use the consuming project's installed version and package manager. These examples describe the interfaces bundled with this skill; inspect the installed integration's options when package versions differ.

## Pick an integration

| Project | Use | Notes |
| --- | --- | --- |
| Plain web app or custom build | `recss build` CLI | Build a standalone CSS file and link/import it from the app. |
| Vite web app | `@recss/vite` | Plugin invokes the CLI during build and watches source/CSS in development. Import `virtual:recss.css`. |
| Next.js | `@recss/nextjs` | PostCSS plugin; add `@recss utilities;` in a global stylesheet. |
| Expo / React Native | `@recss/native` | Requires Metro CSS processing through `react-native-css`; match the toolchain versions listed below. |

Do not configure multiple integrations to generate the same output. First inspect whether the project already uses recss and retain its setup where it works.

## Standalone CLI

From the recss repository, `cargo run -- build` scans the current project and writes `dist/recss.css`. For an installed executable, run `recss build`. The supported options are:

```sh
recss build --root . --content src --content index.html --out dist/recss.css --target web
```

- `--root` is the project root and defaults to the current directory.
- Repeat `--content` for source roots. Relative paths resolve from `--root`. With no content roots, the root itself is scanned.
- `--out` (also `--output`) changes the generated file; the default is `<root>/dist/recss.css`.
- `--target` is `web` by default, or `native` for unlayered utility output without browser reset/base rules.

Generated web CSS has `reset`, `theme`, `base`, `utilities`, and `app` cascade layer order. Link it before app CSS when using separate `<link>` elements, or import it before app rules in the stylesheet. The generated output is framework CSS; project CSS stays in its own file.

### Expanding `@apply`

The standalone transform reads CSS from stdin and writes compiled CSS to stdout:

```sh
recss transform-css --root . < app.css > app.compiled.css
```

Use `--target native` when transforming for the native CSS engine; this also converts OKLCH colors to sRGB. `@apply` accepts plain known utilities only. Variants and unknown utilities are errors. The transform scans CSS under the project root for declared tokens.

## Vite

Install `@recss/vite` in the Vite app, add the plugin, then import the virtual stylesheet once from the app's CSS entry:

```ts
import { defineConfig } from 'vite'
import recss from '@recss/vite'

export default defineConfig({
  plugins: [recss()],
})
```

```css
@import "virtual:recss.css";
```

The current plugin accepts `content` (array of source roots), `outFile` (default `.recss/recss.css` under the Vite root), `binaryPath` (custom executable), `watch` (disable dev watching with `false`), and `debounce` (watch debounce in milliseconds). `@recss/cli` supplies the platform binary. Verify platform/package availability before changing dependencies or assuming a clean install will work.

The plugin processes CSS files containing `@apply`, runs a utility build for Vite builds, and rebuilds on supported source/CSS changes. Do not separately import the default `dist/recss.css` unless the app intentionally uses a separate CLI build.

## Next.js

Install `@recss/nextjs` and configure it in the project's `postcss.config.mjs`:

```js
export default {
  plugins: {
    '@recss/nextjs': {
      content: ['./app', './pages', './components'],
    },
  },
}
```

Put `@recss utilities;` in a global stylesheet, then import that stylesheet from the App Router root layout or Pages Router `pages/_app`. The plugin also expands plain `@apply` utilities and tracks source roots as PostCSS directory dependencies. `content` defaults to the project root; `binaryPath` can point at a custom recss executable. A custom Next.js PostCSS configuration replaces the default configuration, so list any other required PostCSS plugins too.

## Expo / React Native

The current reference pairing is Expo SDK 58.1, React Native 0.88, `react-native-css` 4.0.0-rc.1, and compatible PostCSS/Metro packages. This is a release-candidate toolchain and does not backport to earlier Expo or React Native versions. Check installed package peer dependencies before upgrading or mixing versions.

The package flow is:

1. Add `withRecss` around the Expo/Metro config (or configure Expo-compatible Metro CSS for framework-less React Native).
2. Add `@recss/native/postcss` to the PostCSS config.
3. Define theme tokens and `@apply` rules in the app's global CSS, then import that CSS once from the app entry (Expo Router: `app/_layout.tsx`).
4. Use `className` on native components through the `react-native-css` Metro integration.

The PostCSS plugin transforms `@apply`, generates native-target rules, and passes CSS theme declarations from `@theme` through as `:root` declarations. The native builder omits browser reset/base rules and cascade layers. Only CSS behavior supported by the native engine has effect; translate unsupported behavior to native equivalents.

## Theme and token workflow

Use ordinary CSS custom properties, often in `@layer theme { :root { ... } }` for web. See the bundled [token catalog](tokens.md) for all built-in token families:

```css
@layer theme {
  :root {
    --color-brand-600: oklch(0.55 0.19 255);
    --color-canvas: oklch(0.98 0.01 250);
    --spacing: 0.25rem;
    --radius-md: 0.5rem;
  }
}
```

Color property names such as `--color-brand-600` make corresponding documented color utilities eligible, for example `bg-brand-600` and `text-brand-600`. The CSS scanner discovers declared custom property names; it does not infer a new utility family from arbitrary property names or read values to guess class behavior. Keep the token declaration in app CSS; generated recss CSS references the custom property but does not copy its custom value.

Numeric spacing utilities derive from `--spacing` (default `0.25rem`); numeric radius utilities derive a radius token from that scale. Avoid runtime-config assumptions: recss does not load JavaScript config files.

## Troubleshooting missing styles

Check these in order:

1. Is the complete class string present as text in a scanned source file? Dynamic fragments are invisible to the scanner.
2. Is that file extension supported and its directory included under `--root` / `--content` or Vite `content`?
3. Is the class in the bundled catalog, with a supported token suffix and variant? Unknown names silently fail to produce rules during `build`.
4. For a custom color utility, does project CSS declare a matching `--color-*` property name, and is that CSS under the project root?
5. Is the generated/virtual stylesheet linked or imported into the actual application entry?
6. Is the output from the correct target? Native output omits reset/base and layers; it also cannot add behavior the native CSS engine does not support.
7. Does an ordinary CSS selector override the utility through cascade order or specificity? Inspect generated CSS and the browser/native computed style before adding more utility classes.

For `@apply` errors, remove variants from the directive and confirm every applied name exists. Use a selector plus ordinary CSS for variant-dependent or unsupported styling.
