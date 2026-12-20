# @recss/vite

## Install

```sh
npm install --save-dev @recss/vite
```

CSS files can use `@apply` to expand recss utilities into declarations inside your own selectors. Vite runs this transform during the build; the emitted CSS contains ordinary declarations and needs no browser runtime:

~~~css
.notice {
  @apply rounded-xl bg-blue-50 p-4 text-blue-900;
}
~~~

The standalone CLI can transform CSS from standard input with `recss transform-css --root . < app.css > app.compiled.css`.

Run the recss Rust binary from Vite and import its generated CSS as a virtual stylesheet.

```ts
import { defineConfig } from 'vite'
import recss from '@recss/vite'

export default defineConfig({
  plugins: [recss()],
})
```

Add the generated stylesheet to the application's CSS entry:

```css
@import "virtual:recss.css";
```

The plugin runs the recss CLI installed by `@recss/cli` before Vite builds and when source or CSS files change during development. `@recss/cli` installs the binary for the current platform automatically. To use a custom executable, provide its path:

```ts
plugins: [recss({ binaryPath: 'path/to/recss' })]
```

Use `content` to pass one or more content roots and `outFile` to change the generated CSS path. The default output is `.recss/recss.css` under the Vite project root. The generated file is imported and bundled by Vite.

Set `mangle: true` to give detected recss utilities short, obfuscated class names in production builds:

```ts
plugins: [recss({ mangle: true })]
```

After Vite writes a production build, the plugin mangles its emitted files and recss emits matching selectors. It never rewrites source files, and development builds stay unchanged. The mapping is written to `.recss/recss.css.mangle.json`; omit it from public deployments if you do not want to expose the original utility names. Static class lists and quoted class strings in class attributes are supported; dynamically constructed names cannot be mapped.

For standalone builds, create a map while generating the RECSS stylesheet, then explicitly run the mangler against the built output directory:

```sh
recss build --mangle-map .recss/recss.css.mangle.json --out dist/recss.css
recss mangle --map .recss/recss.css.mangle.json --built dist
```

The standalone command only runs when invoked and only updates the files under the supplied `--built` paths.

See the [recss project site](https://recss.dev) for framework documentation and other integrations.
