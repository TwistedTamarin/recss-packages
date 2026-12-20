import type { Result, Root } from 'postcss'

export interface recssNextOptions {
  /** Project root used for scanning and output. Defaults to process.cwd(). */
  root?: string
  /** Source roots passed to the recss CLI. Defaults to the project root. */
  content?: string[]
  /** Path to a custom recss executable. Defaults to the platform binary. */
  binaryPath?: string
}

declare function recssNext(options?: recssNextOptions): {
  postcssPlugin: '@recss/nextjs'
  Once(root: Root, helpers: { result: Result }): Promise<void>
}

export default recssNext
