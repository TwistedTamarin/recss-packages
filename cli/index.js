import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

const packages = {
  'darwin-arm64': '@recss/cli-darwin-universal',
  'darwin-x64': '@recss/cli-darwin-universal',
  'linux-x64': '@recss/cli-linux-x64',
  'win32-x64': '@recss/cli-win32-x64',
}

export function getBinaryPath() {
  if (process.env.RECSS_BINARY) return process.env.RECSS_BINARY

  const platform = `${process.platform}-${process.arch}`
  const binaryPackage = packages[platform]

  if (!binaryPackage) {
    throw new Error(`recss does not currently provide a binary for ${platform}.`)
  }

  try {
    return require.resolve(binaryPackage)
  } catch (error) {
    throw new Error(
      `The recss binary package ${binaryPackage} is not installed. Reinstall @recss/cli for your platform or set RECSS_BINARY.`,
      { cause: error },
    )
  }
}
