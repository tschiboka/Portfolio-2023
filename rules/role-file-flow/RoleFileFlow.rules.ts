import { AboveMessage, BelowMessage, Description } from './RoleFileFlow.constants.js'
import { buildShape, getOffenders, isComponentFile, isGovernedRole } from './RoleFileFlow.utils.js'
import { getFileNameOf, getStemOf } from '../role.js'
import { getExpectationFor } from '../role-export-name/RoleExportName.utils.js'
import { isNull } from '../../common/utils/Predicate/Predicate.js'
import type { Rule } from 'eslint'
import type { StatementLike } from './RoleFileFlow.types.js'

const Eslint = {
    RoleFileFlow9: {
        meta: {
            type: 'problem',
            schema: [],
            docs: { description: Description },
            messages: {
                above: AboveMessage,
                below: BelowMessage,
            },
        },
        create(context) {
            const fileName = getFileNameOf(context.filename)
            const expectation = getExpectationFor(fileName)
            if (isNull(expectation) || !isGovernedRole(expectation.role, expectation.expected))
                return {}

            const isPrimary = expectation.role === expectation.expected
            const stem = getStemOf(fileName)

            return {
                Program(node) {
                    const body = (node as unknown as { body?: StatementLike[] }).body ?? []
                    if (isPrimary && !isComponentFile(body, expectation.expected, node, fileName))
                        return

                    const shape = buildShape(expectation.expected, isPrimary)

                    getOffenders(body, expectation.expected, stem, isPrimary).forEach(
                        ({ node: statement, name, homes, side }) =>
                            context.report({
                                messageId: side,
                                node: statement as unknown as Rule.Node,
                                data: { expected: expectation.expected, name, homes, shape },
                            }),
                    )
                },
            }
        },
    } satisfies Rule.RuleModule,
}

export const Rules = { Eslint }
