#!/usr/bin/env node

import { spawnSync } from 'node:child_process'
import { getBinaryPath } from '../index.js'

const result = spawnSync(getBinaryPath(), process.argv.slice(2), {
  stdio: 'inherit',
})

if (result.error) {
  console.error(`Could not start recss: ${result.error.message}`)
  process.exitCode = 1
} else if (result.signal) {
  console.error(`recss stopped by signal ${result.signal}.`)
  process.exitCode = 1
} else {
  process.exitCode = result.status ?? 1
}
