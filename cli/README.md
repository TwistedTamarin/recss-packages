# @recss/cli

The CLI also expands @apply directives from CSS provided on stdin:

~~~sh
recss transform-css --root . < app.css > app.compiled.css
~~~

Install the matching recss binary package and expose it through the `recss` command. The package selects a binary by the current operating system and CPU architecture. macOS uses one universal binary for both Apple silicon and Intel Macs.

```sh
npm install --save-dev @recss/cli
npx recss build
```

`@recss/vite`, `@recss/nextjs`, and `@recss/native` depend on this package, so installing an integration installs the matching binary as an optional platform package. Set `RECSS_BINARY` to use a custom executable.

Supported targets are Windows x64, Linux x64, and universal macOS (arm64 and x64). The Windows x64 executable is included now. To build Linux from Windows, run the root `build-wsl.bat`; it launches the root `build.sh` inside WSL, where the repository is staged under `~/build-recss` before Cargo builds it. Run the root `build.mac.bat` to build the universal macOS binary on the paired Mac mini. Publish each platform package before publishing `@recss/cli`.
