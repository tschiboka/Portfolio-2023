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
const Targets = ['src', 'common', 'server', 'rules', 'scripts', 'api']

/** One `git add` carries about this much of a command line: Windows refuses a longer one. */
const BatchChars = 8000

/** Rewrites the source tree silently, `.prettierignore` deciding what Prettier owns. */
const formatRepo = () =>
    execFileSync(process.execPath, [prettierBin, '--write', ...Targets], {
        cwd: root,
        stdio: 'pipe',
    })

/** The paths split into runs short enough for one `git add` each, since the whole tree is not. */
const inBatches = (paths) =>
    paths
        .reduce(
            (rows, path) => {
                const current = rows.at(-1)
                const chars = current.reduce((total, item) => total + item.length, 0)

                return chars + path.length > BatchChars
                    ? [...rows, [path]]
                    : [...rows.slice(0, -1), [...current, path]]
            },
            [[]],
        )
        .filter((batch) => batch.length)

/** Stages every path given, a batch at a time. */
const stage = (paths) =>
    inBatches(paths).forEach((batch) => execFileSync('git', ['add', '--', ...batch], { cwd: root }))

formatRepo()

const changed = getTrackedChanges()
if (changed.length > 0) {
    stage(changed)
    console.log(ansi.green(`formatted and staged ${changed.length} file(s)`))
    changed.forEach((path) => console.log(`    ${path}`))
}
