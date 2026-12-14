import { Description, Message } from './VerbFirstName.constants.js'
import {
    getName,
    getFirstWord,
    isPascalCase,
    isUnderPascalOwner,
    opensWithVerb,
    startsAFunction,
    toDeclaration,
} from './VerbFirstName.utils.js'
import { isNull } from '../../common/utils/Predicate/Predicate.js'
import type { Rule } from 'eslint'
import type { DeclarationLike, DeclaratorNode, OwnerLike } from './VerbFirstName.types.js'

const Eslint = {
    VerbFirstName9: {
        meta: {
            type: 'suggestion',
            schema: [],
            docs: { description: Description },
        },
        create(context) {
            const check = (node: Rule.Node, declaration: DeclarationLike): void => {
                if (!startsAFunction(declaration)) return

                const name = getName(declaration)
                if (isNull(name) || isPascalCase(name)) return
                if (opensWithVerb(name)) return

                context.report({
                    message: `${Message} \`${name}\` opens with \`${getFirstWord(name)}\`.`,
                    node,
                })
            }

            return {
                VariableDeclarator(node: DeclaratorNode) {
                    check(node, node as unknown as DeclarationLike)
                },
                Property(node) {
                    if (isUnderPascalOwner(node as unknown as OwnerLike)) return
                    check(node, toDeclaration(node))
                },
            }
        },
    } satisfies Rule.RuleModule,
}

export const Rules = { Eslint }
