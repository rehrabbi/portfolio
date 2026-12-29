// Checks the static site without a build step:
//   1. every script parses
//   2. every local file named in the HTML, CSS or JavaScript exists
//   3. every project in the Work section has its preview picture
// Run: node scripts/check-site.mjs
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const SITE = 'site'
// Product names that only look like files
const NOT_FILES = new Set(['Next.js', 'Node.js'])
const problems = []
const files = readdirSync(SITE)

for (const file of files.filter((f) => f.endsWith('.js'))) {
  const run = spawnSync(process.execPath, ['--check', join(SITE, file)], { encoding: 'utf8' })
  if (run.status !== 0) problems.push(`${file} does not parse:\n${run.stderr.trim()}`)
}

let checked = 0
for (const file of files.filter((f) => /\.(html|css|js)$/.test(f))) {
  const text = readFileSync(join(SITE, file), 'utf8')
  // A quoted or url() path to a local file. Web addresses and template strings are skipped.
  const paths = text.matchAll(/["'(`]((?:[\w-]+\/)*[\w.-]+\.(?:jpe?g|png|webp|svg|pdf|css|js))(?:\?[^"'`)]*)?["')`]/g)
  for (const [, path] of paths) {
    if (NOT_FILES.has(path)) continue
    checked += 1
    if (!existsSync(join(SITE, path))) problems.push(`${file} uses ${path}, which does not exist`)
  }
}

const html = readFileSync(join(SITE, 'index.html'), 'utf8')
const work = html.match(/const WORK\s*=\s*\[([\s\S]*?)\n\s*\];?/)
const ids = work ? [...work[1].matchAll(/\bid:\s*'([\w-]+)'/g)].map((m) => m[1]) : []
if (ids.length === 0) problems.push('no projects found in the WORK list in index.html')
for (const id of ids) {
  if (!existsSync(join(SITE, `land-${id}.jpg`))) problems.push(`project ${id} has no land-${id}.jpg`)
}

if (problems.length > 0) {
  console.error(problems.map((p) => `- ${p}`).join('\n'))
  process.exit(1)
}
console.log(`Site files are fine: ${checked} file references and ${ids.length} projects checked.`)
