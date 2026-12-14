import { existsSync } from 'node:fs'
import { MatchingSpecConstants } from './MatchingSpec.constants.js'
import type { Rule } from 'eslint'

export const ErrorMessage = 'A file that carries behaviour must have a spec beside it.'

/** The spec a file owes: `<Folder>/tests/<Base>.spec.<ext>` or `tests/<Base>.<role>.spec.ts`. */
const getSpecName = (base: string, role: string, extension: string): string =>
    role ? `${base}.${role}.spec.ts` : `${base}.spec.${extension}`

/**
 * The index of the folder that owns the file: the nearest ancestor that is no `components/` folder,
 * since a component is covered by the spec of the folder it was extracted from.
 */
const getOwnerIndexOf = (directories: string[]): number =>
    directories.reduce(
        (found, name, position) =>
            name === MatchingSpecConstants.ComponentFolder ? found : position,
        directories.length - 1,
    )

/** Reports the spec the file was expected to have. */
const reportMissing = (context: Rule.RuleContext, specName: string): void =>
    context.report({
        message: [ErrorMessage, `Expected ${specName}.`].join(' '),
        loc: { line: 1, column: 0 },
    })

const Eslint = {
    MatchingSpec9: {
        meta: {
            type: 'problem',
            docs: { description: ErrorMessage },
        },
        create(context) {
            const segments = context.filename.replace(/\\/g, '/').split('/')
            const fileName = segments[segments.length - 1] ?? ''
            const directories = segments.slice(0, -1)
            const folder = directories[directories.length - 1] ?? ''
            const directory = directories.join('/')

            const [base = '', ...suffixParts] = fileName.split('.')
            const extension = suffixParts.pop() ?? ''
            const role = suffixParts.join('.')

            // A barrel binds nothing of its own, so it owes no spec: it re-exports what the files
            // beside it already answer for.
            if (base === 'index') return {}

            if (role) {
                if (!MatchingSpecConstants.TestedRoles.includes(role)) return {}

                const roleSpecName = getSpecName(base, role, extension)
                if (!existsSync(`${directory}/${MatchingSpecConstants.SpecFolder}/${roleSpecName}`))
                    reportMissing(context, roleSpecName)

                return {}
            }

            // A feature's primary file is the one named after its own folder; a component in a
            // `components/` folder is covered by the spec of the folder it left. Anything else is an
            // entry point or a file with no behaviour.
            const isPrimary = base === folder
            const isOwnedComponent = folder === MatchingSpecConstants.ComponentFolder
            if (!isPrimary && !isOwnedComponent) return {}

            const ownerIndex = getOwnerIndexOf(directories)
            const ownerDirectory = directories.slice(0, ownerIndex + 1).join('/')
            const specDirectory = isPrimary ? directory : ownerDirectory
            const owner = directories[ownerIndex] ?? ''
            // The spec is named for the owner's own entry file, not for the leaf that asked.
            const ownerExtension = existsSync(`${ownerDirectory}/${owner}.tsx`) ? 'tsx' : extension
            const specName = getSpecName(isPrimary ? base : owner, '', ownerExtension)

            if (!existsSync(`${specDirectory}/${MatchingSpecConstants.SpecFolder}/${specName}`))
                reportMissing(context, specName)

            return {}
        },
    } satisfies Rule.RuleModule,
}

export const Rules = { Eslint }
