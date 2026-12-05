/**
 * bun run new [number]
 * Copies _starter → template-<n> (next free number by default), renames it,
 * and links it into the workspace. No downloads: every dependency is already
 * in the shared node_modules, so this takes about a second.
 */
import { cp, readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative } from 'node:path'

const root = join(import.meta.dir, '..')
const entries = await readdir(root)
const taken = entries
  .map((name) => /^template-(\d+)$/.exec(name)?.[1])
  .filter((n): n is string => !!n)
  .map(Number)

const arg = process.argv[2]
const n = arg ? Number(arg) : taken.length ? Math.max(...taken) + 1 : 1
if (!Number.isInteger(n) || n < 1) {
  console.error('usage: bun run new [number]')
  process.exit(1)
}

const name = `template-${n}`
const dest = join(root, name)
if (entries.includes(name)) {
  console.error(`✗ ${name} already exists`)
  process.exit(1)
}

const skip = /(^|\/)(node_modules|dist|\.tmp)(\/|$)/
await cp(join(root, '_starter'), dest, {
  recursive: true,
  filter: (src) => !skip.test(relative(root, src)),
})

const pkgPath = join(dest, 'package.json')
const pkg = JSON.parse(await readFile(pkgPath, 'utf8'))
pkg.name = name
await writeFile(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`)

const templatePath = join(dest, 'src/template.ts')
const source = await readFile(templatePath, 'utf8')
await writeFile(
  templatePath,
  source.replace("id: 'starter'", `id: '${name}'`).replace("name: 'Starter'", `name: 'Template ${n}'`),
)

const install = Bun.spawn(['bun', 'install'], { cwd: root, stdout: 'inherit', stderr: 'inherit' })
if ((await install.exited) !== 0) process.exit(1)

console.log(`\n✓ ${name} is ready\n  bun run dev ${n}`)
