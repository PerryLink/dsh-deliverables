import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
const root = path.resolve(import.meta.dirname, '..')
const dsh = process.env.DSH_BIN || 'dsh'
const profile = 'e2e-deliverables'
const home = mkdtempSync(path.join(tmpdir(), 'dsh-deliverables-e2e-'))
const env = { ...process.env, DSH_HOME: home }
const run = (cmd, args, cwd = root) => {
  const r = spawnSync(cmd, args, { cwd, env, encoding: 'utf8' })
  if (r.status !== 0) throw new Error(`${cmd} ${args.join(' ')} failed: ${(r.stderr || r.stdout || '').slice(0, 1000)}`)
  return r.stdout
}
try {
  run(dsh, ['plugin', '--profile', profile, 'add', root])
  const config = run(dsh, ['--profile', profile, '--dump-config'])
  if (!config.includes('id: perrylink-deliverables')) throw new Error('missing dsh-deliverables row')
  for (const file of ['samples/out/demo.xlsx', 'samples/out/demo.pptx', 'samples/out/demo.html']) {
    const stat = statSync(path.join(root, file))
    if (stat.size === 0) throw new Error(`empty sample: ${file}`)
  }
  const test = run('npm', ['test', '--silent'])
  console.log('PASS deliverables profile install, package tests, sample deliverables present')
} finally {
  rmSync(home, { recursive: true, force: true })
}
