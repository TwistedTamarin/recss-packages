import { withReactNativeCSS } from 'react-native-css/metro'

/**
 * Adds React Native CSS processing and className support to a Metro config.
 * CSS compilation is provided by the @recss/native PostCSS plugin.
 */
export function withRecss(config, options = {}) {
  return withReactNativeCSS(config, {
    globalClassNamePolyfill: true,
    ...options,
  })
}

export default withRecss
