const { spawnSync } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const postcss = require('postcss')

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

function replaceRoot(root, css) {
  const parsed = postcss.parse(css, { from: root.source?.input.file })
  root.removeAll()
  root.append(parsed.nodes)
}

async function resolveBinary(options) {
  if (options.binaryPath) return options.binaryPath
  const { getBinaryPath } = await import('@recss/cli')
  return getBinaryPath()
}

function recssNext(options = {}) {
  const projectRoot = path.resolve(options.root ?? process.cwd())
  const contentRoots = options.content ?? ['.']

  return {
    postcssPlugin: '@recss/nextjs',

    async Once(root, { result }) {
      const hasApply = root.toString().includes('@apply')
      let binary
      if (hasApply) {
        binary = await resolveBinary(options)
        const transformed = runRecss(
          binary,
          ['transform-css', '--root', projectRoot],
          projectRoot,
          root.toString(),
        )
        replaceRoot(root, transformed)
      }

      const recssRules = []
      root.walkAtRules('recss', (rule) => recssRules.push(rule))
      for (const rule of recssRules) {
        if (rule.params.trim() !== 'utilities') {
          throw rule.error('Expected `@recss utilities;`.')
        }
      }

      if (recssRules.length === 0) return
      binary ??= await resolveBinary(options)

      const absoluteRoots = contentRoots.map((contentRoot) => path.resolve(projectRoot, contentRoot))
      const outputDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'recss-nextjs-'))
      const outputFile = path.join(outputDirectory, 'recss.css')
      try {
        const args = ['build', '--root', projectRoot, '--out', outputFile]
        for (const contentRoot of absoluteRoots) {
          args.push('--content', contentRoot)
        }
        runRecss(binary, args, projectRoot)

        const generated = fs.readFileSync(outputFile, 'utf8')
        for (const rule of recssRules) {
          const parsed = postcss.parse(generated, { from: outputFile })
          const nodes = parsed.nodes.map((node) => node.clone())
          if (nodes.length > 0) {
            rule.replaceWith(...nodes)
          } else {
            rule.remove()
          }
        }

        for (const contentRoot of absoluteRoots) {
          result.messages.push({
            type: 'dir-dependency',
            dir: contentRoot,
            parent: root.source?.input.file ?? result.opts.from,
            glob: '**/*.{astro,html,htm,js,jsx,php,svelte,ts,tsx,vue,css}',
          })
        }
      } finally {
        fs.rmSync(outputDirectory, { recursive: true, force: true })
      }
    },
  }
}

recssNext.postcss = true
module.exports = recssNext
