import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { readFileSync } from 'node:fs'
import postcss from 'postcss'
import { getBinaryPath } from '@recss/cli'

function runRecss(binary, args, root, input) {
  const result = spawnSync(binary, args, {
    cwd: root,
    encoding: 'utf8',
    input,
    shell: process.platform === 'win32' && /\.(cmd|bat)$/i.test(binary),
  })

  if (result.error || result.status !== 0) {
    const detail = result.error?.message ?? result.stderr?.trim()
    throw new Error(`recss ${args[0]} failed${detail ? `:\n${detail}` : '.'}`, {
      cause: result.error,
    })
  }

  return result.stdout
}

export function recssNative(options = {}) {
  const binary = options.binaryPath ?? getBinaryPath()
  const contentRoots = options.content ?? ['.']

  return {
    postcssPlugin: '@recss/native',

    Once(root, { result }) {
      const projectRoot = path.resolve(options.root ?? process.cwd())
      const output = path.resolve(projectRoot, options.outFile ?? 'dist/recss.native.css')
      const transformArgs = ['transform-css', '--target', 'native', '--root', projectRoot]
      const transformed = runRecss(binary, transformArgs, projectRoot, root.toString())
      root.removeAll()
      root.append(postcss.parse(transformed).nodes)
      const themeOverrides = []
      root.walkAtRules('theme', (rule) => {
        for (const declaration of rule.nodes ?? []) {
          if (declaration.type === 'decl' && declaration.prop.startsWith('--')) {
            themeOverrides.push(declaration.clone())
          }
        }
        rule.remove()
      })

      const buildArgs = [
        'build',
        '--target',
        'native',
        '--root',
        projectRoot,
        '--out',
        output,
      ]
      for (const contentRoot of contentRoots) {
        buildArgs.push('--content', path.resolve(projectRoot, contentRoot))
      }
      runRecss(binary, buildArgs, projectRoot)

      const generated = postcss.parse(readFileSync(output, 'utf8'))
      root.append(generated.nodes)
      if (themeOverrides.length > 0) {
        const themeRule = postcss.rule({ selector: ':root' })
        themeRule.append(themeOverrides)
        root.append(themeRule)
      }

      for (const contentRoot of contentRoots) {
        result.messages.push({
          type: 'dir-dependency',
          dir: path.resolve(projectRoot, contentRoot),
          parent: root.source?.input.file ?? result.opts.from,
          glob: '**/*.{astro,html,htm,js,jsx,php,svelte,ts,tsx,vue,css}',
        })
      }
    },
  }
}

export default recssNative
