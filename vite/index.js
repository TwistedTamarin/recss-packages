import { spawn } from 'node:child_process'
import path from 'node:path'
import { getBinaryPath } from '@recss/cli'

const sourceExtensions = new Set([
  '.astro',
  '.html',
  '.htm',
  '.js',
  '.jsx',
  '.php',
  '.svelte',
  '.ts',
  '.tsx',
  '.vue',
])

const ignoredDirectories = new Set([
  '.git',
  '.recss',
  '_reference',
  'dist',
  'node_modules',
  'target',
])

const importId = 'virtual:recss.css'

function isWithin(root, file) {
  const relative = path.relative(root, file)
  return (
    relative === '' ||
    (relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative))
  )
}

export function recss(options = {}) {
  let config
  let outputFile
  let server
  let buildPromise
  let generated = false
  let watchTimer
  let mangleMapPath
  let mangleEnabled = false

  const contentRoots = options.content ?? []

  function runrecss() {
    if (buildPromise) return buildPromise

    const binary = options.binaryPath ?? getBinaryPath()
    const args = ['build', '--root', config.root, '--out', outputFile]
    if (mangleEnabled) args.push('--mangle-map', mangleMapPath)
    for (const contentRoot of contentRoots) {
      args.push('--content', contentRoot)
    }

    buildPromise = new Promise((resolve, reject) => {
      const child = spawn(binary, args, {
        cwd: config.root,
        shell: process.platform === 'win32' && /\.(cmd|bat)$/i.test(binary),
        stdio: 'inherit',
      })

      child.once('error', (error) => {
        reject(
          new Error(
            `Could not run recss binary "${binary}". Check the executable or set binaryPath in the Vite plugin options.\n${error.message}`,
            { cause: error },
          ),
        )
      })

      child.once('exit', (code, signal) => {
        if (code === 0) {
          generated = true
          resolve()
          return
        }

        reject(new Error(`recss build failed${signal ? ` (${signal})` : ` with exit code ${code}`}.`))
      })
    }).finally(() => {
      buildPromise = undefined
    })

    return buildPromise
  }

  function transformCss(code) {
    const binary = options.binaryPath ?? getBinaryPath()
    const args = ['transform-css', '--root', config.root]

    return new Promise((resolve, reject) => {
      const child = spawn(binary, args, {
        cwd: config.root,
        shell: process.platform === 'win32' && /\.(cmd|bat)$/i.test(binary),
        stdio: ['pipe', 'pipe', 'pipe'],
      })
      let output = ''
      let errorOutput = ''

      child.stdout.setEncoding('utf8')
      child.stderr.setEncoding('utf8')
      child.stdout.on('data', (chunk) => {
        output += chunk
      })
      child.stderr.on('data', (chunk) => {
        errorOutput += chunk
      })
      child.once('error', (error) => {
        reject(
          new Error(
            `Could not run recss CSS transform with "${binary}". Check the executable or set binaryPath in the Vite plugin options.\n${error.message}`,
            { cause: error },
          ),
        )
      })
      child.once('close', (code, signal) => {
        if (code === 0) {
          resolve({ code: output, map: null })
          return
        }
        reject(
          new Error(
            `recss CSS transform failed${signal ? ` (${signal})` : ` with exit code ${code}`}.${errorOutput ? `\n${errorOutput}` : ''}`,
          ),
        )
      })
      child.stdin.end(code)
    })
  }

  function mangleBuiltFiles(files) {
    if (!files.length) return Promise.resolve()

    const binary = options.binaryPath ?? getBinaryPath()
    const args = ['mangle', '--map', mangleMapPath]
    for (const file of files) args.push('--built', file)

    return new Promise((resolve, reject) => {
      const child = spawn(binary, args, {
        cwd: config.root,
        shell: process.platform === 'win32' && /\.(cmd|bat)$/i.test(binary),
        stdio: 'inherit',
      })
      child.once('error', (error) => {
        reject(
          new Error(
            `Could not run recss output mangler with "${binary}". Check the executable or set binaryPath in the Vite plugin options.\n${error.message}`,
            { cause: error },
          ),
        )
      })
      child.once('exit', (code, signal) => {
        if (code === 0) {
          resolve()
          return
        }
        reject(
          new Error(
            `recss output mangling failed${signal ? ` (${signal})` : ` with exit code ${code}`}.`,
          ),
        )
      })
    })
  }

  function shouldRebuild(file) {
    const absoluteFile = path.resolve(file)
    if (absoluteFile === outputFile) return false

    const relativeFile = path.relative(config.root, absoluteFile)
    const parts = relativeFile.split(path.sep)
    const inProject = isWithin(config.root, absoluteFile)
    if (inProject && parts.some((part) => ignoredDirectories.has(part))) {
      return false
    }

    const extension = path.extname(absoluteFile).toLowerCase()
    if (extension === '.css') return inProject
    if (!sourceExtensions.has(extension)) return false

    const roots = contentRoots.length
      ? contentRoots.map((root) => path.resolve(config.root, root))
      : [config.root]

    return roots.some((root) => isWithin(root, absoluteFile))
  }

  function handleFileChange(_event, file) {
    if (!shouldRebuild(file)) return

    clearTimeout(watchTimer)
    watchTimer = setTimeout(async () => {
      try {
        await runrecss()
        server.ws.send({ type: 'full-reload' })
      } catch (error) {
        server.config.logger.error(error instanceof Error ? error.message : String(error))
      }
    }, options.debounce ?? 80)
  }

  function stopWatching() {
    clearTimeout(watchTimer)
    server?.watcher.off('all', handleFileChange)
  }

  return {
    name: '@recss/vite',
    enforce: 'pre',

    configResolved(resolvedConfig) {
      config = resolvedConfig
      outputFile = path.resolve(config.root, options.outFile ?? '.recss/recss.css')
      mangleEnabled = options.mangle === true && resolvedConfig.isProduction
      mangleMapPath = `${outputFile}.mangle.json`
      generated = false
    },

    async buildStart() {
      await runrecss()
    },

    async transform(code, id) {
      const file = id.split('?')[0]
      if (file.toLowerCase().endsWith('.css') && code.includes('@apply')) {
        return transformCss(code)
      }

    },

    resolveId(source) {
      if (source === importId) return outputFile
    },

    async configureServer(devServer) {
      server = devServer
      if (!generated) await runrecss()

      if (options.watch === false) return

      const roots = contentRoots.map((root) => path.resolve(config.root, root))
      if (roots.length > 0) devServer.watcher.add(roots)
      devServer.watcher.on('all', handleFileChange)
      devServer.httpServer?.once('close', stopWatching)
    },

    async writeBundle(outputOptions) {
      if (mangleEnabled) {
        const outputDir = outputOptions.dir
          ? path.resolve(config.root, outputOptions.dir)
          : outputOptions.file
            ? path.dirname(path.resolve(config.root, outputOptions.file))
            : path.resolve(config.root, config.build.outDir)
        if (outputDir === config.root) {
          throw new Error('Refusing to mangle Vite output written directly to the project root.')
        }

        await mangleBuiltFiles([outputDir])
      }
      stopWatching()
    },
  }
}

export default recss
