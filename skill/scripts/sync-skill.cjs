'use strict'

const fs = require('node:fs')
const path = require('node:path')

const packageRoot = path.resolve(__dirname, '..')
const sourceRoot = path.resolve(packageRoot, '../../../skills/recss')

for (const name of ['SKILL.md', 'README.md']) {
  fs.copyFileSync(path.join(sourceRoot, name), path.join(packageRoot, name))
}

const sourceReferences = path.join(sourceRoot, 'references')
const packageReferences = path.join(packageRoot, 'references')
fs.rmSync(packageReferences, { recursive: true, force: true })
fs.cpSync(sourceReferences, packageReferences, { recursive: true })
fs.copyFileSync(path.resolve(packageRoot, '../../../LICENSE'), path.join(packageRoot, 'LICENSE'))
