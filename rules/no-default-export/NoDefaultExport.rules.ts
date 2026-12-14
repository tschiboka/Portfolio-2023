import { DefaultExportName, ErrorMessage } from './NoDefaultExport.constants.js'
import { isString } from '../../common/utils/Predicate/Predicate.js'
import type { Rule } from 'eslint'

const getName = (exported: { name?: unknown; value?: unknown }): string =>
    isString(exported.name) ? exported.name : isString(exported.value) ? exported.value : ''

const Eslint = {
    NoDefaultExport9: {
        meta: {
            type: 'problem',
            docs: { description: ErrorMessage },
        },
        create(context) {
            const report = (node: Rule.Node) => context.report({ message: ErrorMessage, node })

            return {
                ExportDefaultDeclaration: report,
                ExportNamedDeclaration(node) {
                    const namesDefault = node.specifiers.some(
                        ({ exported }) => getName(exported) === DefaultExportName,
                    )
                    if (namesDefault) report(node)
                },
            }
        },
    } satisfies Rule.RuleModule,
}

export const Rules = { Eslint }
