#!/usr/bin/env node

import { execSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ansi } from './ansi.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

/** The files a text round-trip can damage. An image decodes to these characters by chance. */
const TextExtensions = new Set([
    '.ts',
    '.tsx',
    '.js',
    '.jsx',
    '.mjs',
    '.cjs',
    '.md',
    '.json',
    '.css',
    '.scss',
    '.html',
    '.yml',
    '.yaml',
    '.sh',
    '.txt',
])

/** Hooks and dotfiles that carry prose but no extension. */
const TextNames = new Set(['.githooks/pre-commit', '.githooks/commit-msg', '.githooks/step.sh'])

/** Build output is generated, so a hit there is a hit in its source. */
const Skipped = [/^rules\/dist\//, /^node_modules\//, /\.generated\./]

/**
 * A doubled character always starts with byte C3 or C2: the leading byte of a UTF-8 sequence,
 * read as Latin-1 and written back as UTF-8, becomes U+00C3 or U+00C2. Written as escapes so
 * this file carries none of them and cannot flag itself.
 */
const Doubled = /[\u00C3\u00C2]/

/** Every tracked file worth reading, as the worktree holds it. */
const trackedFiles = () =>
    execSync('git ls-files -z', { cwd: root })
        .toString()
        .split('\0')
        .filter((file) => file !== '')
        .filter((file) => TextExtensions.has(extname(file)) || TextNames.has(file))
        .filter((file) => Skipped.every((pattern) => !pattern.test(file)))
        // The index names a file the worktree has already deleted, and there are no bytes left to read.
        .filter((file) => existsSync(join(root, file)))

/** The first doubled character in a file, with the line and a fragment of it around it. */
const findingIn = (file) => {
    const lines = readFileSync(join(root, file), 'utf8').split(/\r?\n/)
    const index = lines.findIndex((line) => Doubled.test(line))

    if (index === -1) return null

    const line = lines[index]
    const at = line.search(Doubled)

    return { file, line: index + 1, fragment: line.slice(Math.max(at - 20, 0), at + 20).trim() }
}

const report = (findings) => {
    console.error('')
    for (const { file, line, fragment } of findings)
        console.error(`  ${ansi.red('✗')} ${file}:${line}  ${ansi.yellow(fragment)}`)
    console.error('')
    console.error(
        ansi.yellow(
            'These are characters read as Latin-1 and written back as UTF-8. Restore the character each one stands for.',
        ),
    )
    console.error('')
}

/** Exit codes: 0 nothing doubled, 1 a file carries a doubled character. */
const main = () => {
    const findings = trackedFiles()
        .map(findingIn)
        .filter((finding) => finding !== null)

    if (findings.length === 0) return 0

    report(findings)
    console.error(ansi.red('[commit-encoding] fix the characters above, then commit again.'))

    return 1
}

process.exit(main())
