#!/usr/bin/env node

import { execSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ansi } from './ansi.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

/** The three buckets a staged path falls into, in the order the summary prints them. */
const Buckets = ['new', 'updated', 'deleted']

/** A path git reports as a rename, whether `old -> new` or `old => new`, is counted by the new one. */
const destinationOf = (path) => {
    const arrow = path.includes(' => ') ? ' => ' : ' -> '

    return path.includes(arrow) ? path.slice(path.indexOf(arrow) + arrow.length) : path
}

/** True while git is finishing a merge, where the worktree is git's business, not the writer's. */
const isMerging = () => {
    try {
        execSync('git rev-parse -q --verify MERGE_HEAD', { cwd: root, stdio: 'ignore' })
        return true
    } catch {
        return false
    }
}

/** Each staged path, with the status column the bucket is read from. */
const getStagedPaths = () =>
    execSync('git status --porcelain', { cwd: root })
        .toString()
        .split('\n')
        .filter(Boolean)
        .filter((line) => line[0] !== '?' && line[0] !== ' ')
        .map((line) => ({ status: line[0], path: destinationOf(line.slice(3).trim()) }))

/** Which bucket a staged status belongs to: an add is new, a delete is gone, the rest update. */
const getBucket = (status) => {
    if (status === 'A') return 'new'
    if (status === 'D') return 'deleted'

    return 'updated'
}

/** The lines each staged path adds and removes; a binary path reports `-` in place of either. */
const getLines = () =>
    Object.fromEntries(
        execSync('git diff --cached --numstat', { cwd: root })
            .toString()
            .split('\n')
            .filter(Boolean)
            .map((line) => {
                const [added, removed, path] = line.split('\t')

                return [destinationOf(path), { added, removed }]
            }),
    )

/** A count git left out, which is how it reports a binary path. */
const isBinary = (count) => count === '-'

/** One bucket's files, and the lines they carry, with binaries counted apart from the rest. */
const getTotals = (staged, lines) =>
    staged.reduce(
        (totals, { status, path }) => {
            const bucket = getBucket(status)
            const counts = lines[path] ?? { added: '0', removed: '0' }
            const row = totals[bucket]

            return {
                ...totals,
                [bucket]: {
                    files: row.files + 1,
                    added: row.added + (isBinary(counts.added) ? 0 : Number(counts.added)),
                    removed: row.removed + (isBinary(counts.removed) ? 0 : Number(counts.removed)),
                    binaries: row.binaries + (isBinary(counts.added) ? 1 : 0),
                },
            }
        },
        Object.fromEntries(
            Buckets.map((bucket) => [bucket, { files: 0, added: 0, removed: 0, binaries: 0 }]),
        ),
    )

/** What one bucket says about itself: its files, then the lines it adds and removes. */
const describeRow = (bucket, row) => {
    const changes = [
        row.added ? `+${row.added}` : '',
        row.removed ? `-${row.removed}` : '',
        row.binaries ? `${row.binaries} binary` : '',
    ]
        .filter(Boolean)
        .join(' ')

    return `${bucket.padEnd(Math.max(...Buckets.map((name) => name.length)))} ${String(row.files).padStart(3)} file${row.files === 1 ? '' : 's'}  ${changes}`
}

/** The whole commit in one line, worded the way git words it. */
const describeTotal = (totals) => {
    const sum = (key) => Buckets.reduce((total, bucket) => total + totals[bucket][key], 0)
    const files = sum('files')

    return `${files} file${files === 1 ? '' : 's'} changed, ${sum('added')} insertion(s), ${sum('removed')} deletion(s)`
}

/** Exit codes: 0 nothing worth reporting, 1 git refused to answer. */
const main = () => {
    if (isMerging()) return 0

    const staged = getStagedPaths()
    if (!staged.length) {
        console.error(ansi.yellow('Nothing is staged — there is no commit to make.'))
        return 0
    }

    const totals = getTotals(staged, getLines())

    console.error(ansi.cyan('You are about to commit the following changes:'))
    Buckets.filter((bucket) => totals[bucket].files).forEach((bucket) =>
        console.error(`  ${describeRow(bucket, totals[bucket])}`),
    )
    console.error(`  ${describeTotal(totals)}`)

    return 0
}

process.exit(main())
