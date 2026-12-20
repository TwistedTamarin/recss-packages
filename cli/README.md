# @recss/cli

The recss command line interface builds generated CSS for your project and can transform CSS files that use `@apply`.

## Install

```sh
npm install --save-dev @recss/cli
```

The package installs the matching executable for your platform automatically. Supported platforms are Windows x64, Linux x64, and universal macOS for Apple silicon and Intel Macs.

## Build CSS

Run the CLI from your project root:

```sh
npx recss build
```

## Transform CSS

The `transform-css` command expands `@apply` directives. It reads CSS from standard input and writes the transformed CSS to standard output:

```sh
npx recss transform-css --root . < app.css > app.compiled.css
```

Framework integrations such as `@recss/vite`, `@recss/nextjs`, and `@recss/native` install the CLI as a dependency. Set `RECSS_BINARY` to use a custom executable instead of the bundled platform binary.

See the [recss project site](https://recss.dev) for documentation and integration guides.
