#!/usr/bin/env node
'use strict'

const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

function parseArgs(args) {
  const options = { agent: null, scope: null, force: false }

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index]
    if (arg === '--force') {
      options.force = true
      continue
    }

    const key = arg === '--agent' || arg === '--scope' ? arg.slice(2) : null
    if (!key || !args[index + 1]) {
      throw new Error(`Unknown or incomplete option: ${arg}`)
    }

    options[key] = args[index + 1]
    index += 1
  }

  if (!['codex', 'claude', 'both'].includes(options.agent)) {
    throw new Error('Choose --agent codex, claude, or both.')
  }
  if (!['project', 'user'].includes(options.scope)) {
    throw new Error('Choose --scope project or user.')
  }

  return options
}

function install(options) {
  const packageRoot = path.resolve(__dirname, '..')
  const agents = options.agent === 'both' ? ['codex', 'claude'] : [options.agent]
  const destinations = agents.map((agent) => {
    const parent = agent === 'codex' ? '.agents/skills' : '.claude/skills'
    const base = options.scope === 'user' ? os.homedir() : process.cwd()
    return path.join(base, parent, 'recss')
  })

  const existing = destinations.filter((destination) => fs.existsSync(destination))
  if (existing.length && !options.force) {
    throw new Error(
      `Skill already exists at ${existing.join(', ')}. Add --force to replace it.`,
    )
  }

  for (const destination of destinations) {
    if (fs.existsSync(destination)) {
      fs.rmSync(destination, { recursive: true, force: true })
    }
    fs.mkdirSync(destination, { recursive: true })
    for (const name of ['SKILL.md', 'README.md', 'LICENSE']) {
      fs.copyFileSync(path.join(packageRoot, name), path.join(destination, name))
    }
    fs.cpSync(path.join(packageRoot, 'references'), path.join(destination, 'references'), {
      recursive: true,
    })
    process.stdout.write(`Installed recss skill at ${destination}\n`)
  }
}

try {
  const [command, ...args] = process.argv.slice(2)
  if (command !== 'install') {
    throw new Error('Usage: recss-skill install --agent <codex|claude|both> --scope <project|user> [--force]')
  }
  install(parseArgs(args))
} catch (error) {
  process.stderr.write(`${error.message}\n`)
  process.exitCode = 1
}
