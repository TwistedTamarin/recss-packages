import type { Plugin } from 'vite'

export interface recssPluginOptions {
  /** Path or command name for the recss executable. Defaults to `recss`. */
  binaryPath?: string
  /** Content roots passed to the recss CLI. Defaults to the Vite project root. */
  content?: string[]
  /** Generated CSS path relative to the Vite project root. Defaults to `.recss/recss.css`. */
  outFile?: string
  /** Obfuscate RECSS utility names in production output. Defaults to `false`. */
  mangle?: boolean
  /** Debounce delay for source and CSS changes. Defaults to 80 ms. */
  debounce?: number
  /** Disable dev-server rebuilds on file changes. Defaults to `true`. */
  watch?: boolean
}

export declare function recss(options?: recssPluginOptions): Plugin
export default recss
