# @recss/nextjs

Use recss utilities and `@apply` in a Next.js project through its PostCSS pipeline. The integration works with both App Router and Pages Router projects and does not add a webpack hook.

Install the package:

```sh
npm install @recss/nextjs
```

Create `postcss.config.mjs` in the project root:

```js
export default {
  plugins: {
    '@recss/nextjs': {
      content: ['./app', './pages', './components'],
    },
  },
}
```

Add the utilities directive and any `@apply` rules to a global stylesheet:

```css
@recss utilities;

.notice {
  @apply rounded-xl bg-blue-50 p-4 text-blue-900;
}
```

Import the stylesheet from the root layout in the App Router:

```tsx
import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

For the Pages Router, import the stylesheet from `pages/_app.js` or `pages/_app.tsx`.

`@recss/nextjs` runs the recss CLI when PostCSS processes a stylesheet containing `@apply` or `@recss utilities;`. The utilities directive inserts the generated recss stylesheet at that position. Source roots are passed to Next.js as PostCSS directory dependencies so changes can trigger rebuilds.

The `content` option defaults to the project root. Generated CSS is inserted directly into the stylesheet, and its temporary build file is removed after processing. Set `binaryPath` to use a custom recss executable.

Next.js disables its default PostCSS setup when a custom PostCSS configuration is present. Add any other PostCSS transformations your project needs to `postcss.config.mjs`.

See the [recss project site](https://recss.dev) for framework documentation and other integrations.
