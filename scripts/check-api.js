#!/usr/bin/env node

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ansi } from './ansi.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const projects = ['app', 'projects']
const openapiTsBin = join(
    dirname(createRequire(import.meta.url).resolve('@hey-api/openapi-ts/package.json')),
    'bin',
    'run.js',
)
const redoclyBin = join(
    dirname(createRequire(import.meta.url).resolve('@redocly/cli/package.json')),
    'bin',
    'cli.js',
)

/** The `info.version` an entry point declares. */
const readApiVersion = (project) => {
    const entry = readFileSync(join(root, 'api', project, 'openapi.yaml'), 'utf8')

    return entry.match(/^ {4}version: (.+)$/m)?.[1]
}

/** Keys declared directly under the block that opens on `start`, in file order. */
const childKeys = (lines, start) => {
    const indent = lines[start].search(/\S/)

    return lines.slice(start + 1).reduce(
        (state, line) => {
            if (state.done || line.trim() === '') return state

            const level = line.search(/\S/)
            if (level <= indent) return { ...state, done: true }
            if (level !== indent + 4 || !line.trim().endsWith(':')) return state

            return { ...state, keys: [...state.keys, line.trim().slice(0, -1)] }
        },
        { keys: [], done: false },
    ).keys
}

/** True where the keys read in alphabetical order. */
const isSorted = (keys) => keys.every((key, index) => index === 0 || keys[index - 1] <= key)

/** Every `paths` block key is alphabetical, and so is each path's verb list. */
const unsortedBlocks = (file) => {
    const lines = readFileSync(join(root, file), 'utf8').split(/\r?\n/)
    const pathsIndex = lines.findIndex((line) => line.trim() === 'paths:')
    if (pathsIndex === -1) return []

    const paths = childKeys(lines, pathsIndex)
    const verbs = paths.map((route) => {
        const start = lines.findIndex(
            (line, index) =>
                index > pathsIndex &&
                line.trim() === `${route}:` &&
                line.search(/\S/) === lines[pathsIndex].search(/\S/) + 4,
        )

        return start === -1 ? [] : childKeys(lines, start)
    })

    return [paths, ...verbs]
        .filter((keys) => !isSorted(keys))
        .map((keys) => `[api] ${file} keys must be alphabetical — ${[...keys].sort().join(', ')}`)
}

/** Every file under a folder, keyed by its relative path, for an exact comparison. */
const readTree = (dir) =>
    existsSync(dir)
        ? Object.fromEntries(
              readdirSync(dir, { recursive: true, withFileTypes: true })
                  .filter((entry) => entry.isFile())
                  .map((entry) => {
                      const path = join(entry.parentPath, entry.name)

                      return [relative(dir, path).replaceAll('\\', '/'), readFileSync(path, 'utf8')]
                  }),
          )
        : {}

/** Regenerates a project into a scratch folder and names every file that differs. */
const staleFiles = (project) => {
    const scratch = mkdtempSync(join(tmpdir(), 'api-'))
    const spec = join(scratch, 'bundled.yaml')
    const generated = join(scratch, 'generated')

    try {
        execFileSync(
            process.execPath,
            [redoclyBin, 'bundle', `api/${project}/openapi.yaml`, '-o', spec],
            { cwd: root, stdio: 'pipe' },
        )
        execFileSync(
            process.execPath,
            [openapiTsBin, '-f', `api/${project}/openapi-ts.config.ts`],
            {
                cwd: root,
                stdio: 'pipe',
                env: { ...process.env, API_OUTPUT_DIR: generated, API_SPEC: spec },
            },
        )

        const fresh = readTree(generated)
        const committed = readTree(join(root, 'api', project, 'generated'))
        const names = [...new Set([...Object.keys(fresh), ...Object.keys(committed)])].sort()

        return names
            .filter((name) => fresh[name] !== committed[name])
            .map((name) => `api/${project}/generated/${name}`)
    } finally {
        rmSync(scratch, { recursive: true, force: true })
    }
}

const main = () => {
    const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
    const drifted = projects.filter((project) => readApiVersion(project) !== version)

    drifted.forEach((project) =>
        console.error(
            ansi.red(
                `[api] api/${project}/openapi.yaml version must match package.json ${version}`,
            ),
        ),
    )

    const stale = projects.flatMap(staleFiles)
    stale.forEach((path) =>
        console.error(ansi.red(`[api] ${path} is out of date — run npm run build:api`)),
    )

    const entries = projects.flatMap((project) => [
        `api/${project}/openapi.yaml`,
        ...(existsSync(join(root, 'api', project, 'paths'))
            ? readdirSync(join(root, 'api', project, 'paths'), {
                  recursive: true,
                  withFileTypes: true,
              })
                  .filter((entry) => entry.isFile())
                  .map(
                      (entry) =>
                          `api/${project}/paths/${relative(join(root, 'api', project, 'paths'), join(entry.parentPath, entry.name)).replaceAll('\\', '/')}`,
                  )
            : []),
    ])
    const unsorted = entries.flatMap(unsortedBlocks)
    unsorted.forEach((message) => console.error(ansi.red(message)))

    return drifted.length > 0 || stale.length > 0 || unsorted.length > 0 ? 1 : 0
}

process.exit(main())
