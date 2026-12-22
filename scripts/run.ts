/**
 * bun run <dev|build|preview|typecheck> [n|starter] [...args]
 *   bun run dev 1          → vite dev server for template-1
 *   bun run build          → build every template
 *   bun run build 2        → build template-2 only
 */
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dir, '..')
const [script, target, ...rest] = process.argv.slice(2)
if (!script) {
  console.error('usage: bun run <dev|build|preview|typecheck> [n|starter]')
  process.exit(1)
}

const dirFor = (t: string) => (t === 'starter' ? '_starter' : /^\d+$/.test(t) ? `template-${t}` : t)

let dirs: string[]
if (target) {
  dirs = [dirFor(target)]
} else if (script === 'build' || script === 'typecheck') {
  dirs = ['_starter', ...readdirSync(root).filter((d) => /^template-\d+$/.test(d)).sort((a, b) => Number(a.slice(9)) - Number(b.slice(9)))]
} else {
  console.error(`which template? e.g. bun run ${script} 1`)
  process.exit(1)
}

for (const dir of dirs) {
  const cwd = join(root, dir)
  if (!existsSync(join(cwd, 'package.json'))) {
    console.error(`✗ ${dir} not found`)
    process.exit(1)
  }
  if (dirs.length > 1) console.log(`\n▸ ${dir}`)
  const proc = Bun.spawn(['bun', 'run', script, ...rest], { cwd, stdout: 'inherit', stderr: 'inherit', stdin: 'inherit' })
  const code = await proc.exited
  if (code !== 0) process.exit(code)
}
