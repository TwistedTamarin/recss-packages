# @recss/native

React Native and Expo integration for recss. It uses the current Metro CSS pipeline and `react-native-css` to compile recss utility rules into native styles. The Rust compiler still scans source files and generates the stylesheet at build time; there is no runtime recss parser.

This release supports Expo SDK 58.1, React Native 0.88, and `react-native-css` 4.0.0-rc.1. It does not support earlier Expo or React Native releases. `react-native-css` is a release candidate, so keep its version aligned with the one shown below.

## Install

```sh
npm install @recss/native react-native-css@4.0.0-rc.1
npx expo install react-native-reanimated react-native-worklets
```

Use the React Native version selected for your Expo SDK. Install PostCSS if your project does not already provide it. For a React Native project without Expo, install `@expo/metro-config` and use it to create the Metro config; the `expo` package itself is optional.

## Configure Metro

Wrap the Expo Metro config with `withRecss`:

```js
const { getDefaultConfig } = require('expo/metro-config')
const { withRecss } = require('@recss/native/metro')

const config = getDefaultConfig(__dirname)

module.exports = withRecss(config)
```

`withRecss` enables the `react-native-css` Metro integration and `className` mapping for React Native components. It accepts the engine options too:

```js
module.exports = withRecss(config, { inlineRem: 16 })
```

## Configure PostCSS

Create `postcss.config.mjs`:

```js
import recssNative from '@recss/native/postcss'

export default {
  plugins: [recssNative()],
}
```

The plugin expands `@apply`, scans React Native source files, and appends the generated native-target utilities to the imported CSS. It also reports source directories as PostCSS dependencies so supported Metro CSS pipelines can rebuild when source files change.

## Add the CSS entry

Create `global.css` and import it at the top of your app entry (or `app/_layout.tsx` when using Expo Router):

Put recss tokens and utilities in the imported CSS file. Native builds convert theme colors from OKLCH into sRGB colors supported by the native CSS engine:

```css
@theme {
  --color-brand-500: oklch(0.62 0.19 255);
}

.surface {
  @apply rounded-xl bg-white p-4;
}
```

```tsx
import './global.css'
import { Text, View } from 'react-native'

export function Welcome() {
  return (
    <View className="flex-1 items-center justify-center bg-brand-500 p-6">
      <Text className="text-lg font-semibold text-white">Hello from recss</Text>
    </View>
  )
}
```

For Expo Router, import the CSS once from `app/_layout.tsx`. Metro CSS support is required for bare React Native projects; `react-native-css` uses Expo's Metro CSS asset pipeline through `@expo/metro-config`.

## Native support boundary

The native target omits browser reset and base rules, and emits utilities without CSS cascade layers. The `react-native-css` engine maps supported CSS declarations and selectors to React Native styles. CSS features without a React Native equivalent, such as browser-only pseudo-elements, filters, and unsupported layout properties, do not gain native behavior just because recss generated their utilities. Check that the CSS engine supports a utility before relying on it in a native screen.

Use recss's web target for websites and the native target through this package for Expo or React Native. Both targets use the same token names and utility class names.

See the [recss project site](https://recss.dev) for framework documentation and other integrations.
