export interface recssMetroOptions {
  globalClassNamePolyfill?: boolean
  inlineRem?: number
  inlineVariables?: boolean
  [option: string]: unknown
}

export declare function withRecss<TConfig extends object>(
  config: TConfig,
  options?: recssMetroOptions,
): TConfig

export default withRecss
