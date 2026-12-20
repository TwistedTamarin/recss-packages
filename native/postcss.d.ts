export interface recssNativeOptions {
  /** Project root used for scanning and output. Defaults to process.cwd(). */
  root?: string
  /** Source roots to scan and watch. Defaults to the project root. */
  content?: string[]
  /** Generated native stylesheet path. Defaults to dist/recss.native.css. */
  outFile?: string
  /** Path to a custom recss executable. Defaults to the platform binary. */
  binaryPath?: string
}

export declare function recssNative(options?: recssNativeOptions): {
  postcssPlugin: string
  Once: (...args: any[]) => void
}

export default recssNative
