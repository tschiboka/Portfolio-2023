import { NoAdHocFileSuffixConstants } from './NoAdHocFileSuffix.constants.js'
import type { Rule } from 'eslint'

export const ErrorMessage = 'A file must not have an ad-hoc suffix.'

const { AllowedRoles, AllowedBareNames, AllowedParentFolders } = NoAdHocFileSuffixConstants

const role = `(${AllowedRoles.join('|')})`

/** Any word — a `spec` composite names its subject, so the subject need not be a role. */
const word = '[a-zA-Z][a-zA-Z0-9]*'

/** `d.ts` first — it is two dot-segments, and the alternation must prefer it over `ts`. */
const extension = '(d\\.ts|ts|tsx|js|jsx)'

/**
 * Legal filename shapes, one line per pattern below:
 *
 * ```text
 * a.ts                    extension only
 * a.utils.ts              role
 * a.queries.mocks.ts      role.role
 * a.spec.utils.mocks.ts   spec.role.role
 * a.utils.mocks.spec.ts   role.role.spec
 * a.queries.spec.utils.ts role.spec.role
 * a.renderers.spec.tsx    <any word>.spec
 * a.spec.renderers.tsx    spec.<any word>
 * ```
 */
const AllowedSuffixRegexps = [
    new RegExp(`^${role}\\.${extension}$`),
    new RegExp(`^${role}\\.${role}\\.${extension}$`),
    new RegExp(`^spec\\.${role}\\.${role}\\.${extension}$`),
    new RegExp(`^${role}\\.${role}\\.spec\\.${extension}$`),
    new RegExp(`^${role}\\.spec\\.${role}\\.${extension}$`),
    new RegExp(`^${word}\\.spec\\.${extension}$`),
    new RegExp(`^spec\\.${word}\\.${extension}$`),
]

const Eslint = {
    NoAdHocFileSuffix9: {
        meta: {
            type: 'layout',
            docs: { description: ErrorMessage },
        },
        create(context) {
            const segments = context.filename.replace(/\\/g, '/').split('/')
            const fileName = segments[segments.length - 1] ?? ''
            const parentFolder = segments[segments.length - 2] ?? ''

            const [baseName = '', ...suffixParts] = fileName.split('.')
            const suffix = suffixParts.join('.')

            // A bare name states no role, so it is legal as a named entry point, as the file named
            // after its own folder, or inside a folder that already carries the context
            // (`components/`, `utils/`, `tests/`). `no-misnamed-primary-file` owns the spelling.
            const isBare = suffixParts.length === 1
            const isAllowed = isBare
                ? AllowedBareNames.includes(baseName) ||
                  baseName === parentFolder ||
                  AllowedParentFolders.includes(parentFolder)
                : AllowedSuffixRegexps.some((regexp) => regexp.test(suffix))
            if (isAllowed) return {}

            const reported = isBare ? fileName : `.${suffix}`
            context.report({
                message: [ErrorMessage, `Got ${reported}.`].join(' '),
                loc: { line: 1, column: 0 },
            })

            return {}
        },
    } satisfies Rule.RuleModule,
}

export const Rules = { Eslint }
