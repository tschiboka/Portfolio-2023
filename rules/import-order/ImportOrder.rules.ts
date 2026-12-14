import { ErrorMessage } from './ImportOrder.constants.js'
import { isOutOfOrder, getRanks } from './ImportOrder.utils.js'
import { isDefined } from '../../common/utils/Predicate/Predicate.js'
import type { Rule } from 'eslint'
import type { ImportNode, ImportRanks, ImportStatement } from './ImportOrder.types.js'
import type { Nullable } from '../../common/utils/Generics/Generics.types.js'

/** `importKind` is the one field the TypeScript parser adds at runtime and the node types omit. */
const getImportKind = (node: object): unknown => ('importKind' in node ? node.importKind : null)

const getShape = (node: ImportNode): ImportStatement => ({
    source: node.source,
    specifiers: node.specifiers,
    importKind: getImportKind(node),
})

const Eslint = {
    ImportOrder9: {
        meta: {
            type: 'problem',
            docs: { description: ErrorMessage },
        },
        create(context) {
            let previous: Nullable<ImportRanks> = null
            // ESLint walks on past a report, so this flag is what holds the rule to one violation.
            let hasReported = false

            return {
                ImportDeclaration(node) {
                    if (hasReported) return

                    const current = getRanks(getShape(node))
                    if (isDefined(previous) && isOutOfOrder(previous, current)) {
                        hasReported = true
                        context.report({ message: ErrorMessage, node })

                        return
                    }

                    previous = current
                },
            }
        },
    } satisfies Rule.RuleModule,
}

export const Rules = { Eslint }
