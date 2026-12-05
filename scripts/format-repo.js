#!/usr/bin/env node

import { execFileSync, execSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ansi } from './ansi.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

/** Prettier's own entry point, resolved here so a hook never depends on `npx` or on `PATH`. */
const prettierBin = createRequire(import.meta.url).resolve('prettier/bin/prettier.cjs')

/** Every tracked file the formatting has left different from the index. */
const getTrackedChanges = () =>
    execSync('git diff --name-only', { cwd: root }).toString().split('\n').filter(Boolean)

/** The folders worth formatting: source, not vendored builds and not generated mirrors. */
const Targets = ['src', 'common', 'server', 'rules', 'scripts']

/** Rewrites the source tree silently, `.prettierignore` deciding what Prettier owns. */
const formatRepo = () =>
    execFileSync(process.execPath, [prettierBin, '--write', ...Targets], {
        cwd: root,
        stdio: 'pipe',
    })

formatRepo()

const changed = getTrackedChanges()
if (changed.length > 0) {
    execFileSync('git', ['add', '--', ...changed], { cwd: root })
    console.log(ansi.green(`formatted and staged ${changed.length} file(s)`))
    changed.forEach((path) => console.log(`    ${path}`))
}
