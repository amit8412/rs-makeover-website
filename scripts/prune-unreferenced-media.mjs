import { existsSync, readdirSync, readFileSync, rmSync, rmdirSync, statSync } from 'node:fs'
import { isAbsolute, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const dist = resolve(root, 'dist')

if (!existsSync(dist) || !statSync(dist).isDirectory()) {
  throw new Error('Expected the Vite build output directory at dist/.')
}

function assertWithinDist(target) {
  const relativeTarget = relative(dist, target)
  if (!relativeTarget || relativeTarget === '..' || relativeTarget.startsWith(`..${sep}`) || isAbsolute(relativeTarget)) {
    throw new Error('Refusing to prune a path outside the dist output directory.')
  }
}

function filesUnder(directory) {
  if (!existsSync(directory)) return []
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name)
    return entry.isDirectory() ? filesUnder(path) : [path]
  })
}

function removeEmptyDirectories(directory) {
  if (!existsSync(directory) || !statSync(directory).isDirectory()) return
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) removeEmptyDirectories(resolve(directory, entry.name))
  }
  if (readdirSync(directory).length === 0) rmdirSync(directory)
}

function localAssetPath(url) {
  const parsed = new URL(url, 'https://rs-makeover.invalid')
  if (parsed.origin !== 'https://rs-makeover.invalid') {
    throw new Error(`Expected a local media URL, received ${url}.`)
  }
  return decodeURIComponent(parsed.pathname).slice(1).split('/').join(sep)
}

const portfolioSource = readFileSync(resolve(root, 'src', 'data', 'portfolio.ts'), 'utf8')
const compiledPortfolio = ts.transpileModule(portfolioSource, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
}).outputText
const dataModule = await import(`data:text/javascript;base64,${Buffer.from(compiledPortfolio).toString('base64')}`)
const keep = new Set()

for (const category of dataModule.CATEGORIES) {
  for (const photo of category.photos) {
    keep.add(resolve(dist, localAssetPath(photo.src)))
    if (photo.thumb) keep.add(resolve(dist, localAssetPath(photo.thumb)))
  }
  if (category.video) {
    keep.add(resolve(dist, localAssetPath(category.video.src)))
    keep.add(resolve(dist, localAssetPath(category.video.poster)))
  }
}

for (const reel of dataModule.REELS) {
  keep.add(resolve(dist, localAssetPath(reel.src)))
  keep.add(resolve(dist, localAssetPath(reel.poster)))
}

for (const asset of keep) {
  assertWithinDist(asset)
  if (!existsSync(asset) || !statSync(asset).isFile()) {
    throw new Error(`Referenced media is missing from dist: ${relative(dist, asset)}`)
  }
}

const removed = []
for (const directory of ['gallery', 'videos']) {
  const mediaRoot = resolve(dist, directory)
  for (const file of filesUnder(mediaRoot)) {
    if (keep.has(file)) continue
    assertWithinDist(file)
    rmSync(file)
    removed.push(relative(dist, file))
  }
  removeEmptyDirectories(mediaRoot)
}

const unusedBridalEdit = resolve(dist, 'bridal-edit')
if (existsSync(unusedBridalEdit)) {
  assertWithinDist(unusedBridalEdit)
  rmSync(unusedBridalEdit, { recursive: true })
  removed.push('bridal-edit/')
}

console.log(`Kept ${keep.size} referenced gallery/video assets; excluded ${removed.length} unused or duplicate assets from dist.`)
