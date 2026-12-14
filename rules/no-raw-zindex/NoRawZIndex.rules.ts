import { ErrorMessage, StyleKey, TsKey } from './NoRawZIndex.constants.js'
import {
    isConstToken,
    isObjectPattern,
    isShorthand,
    isStyleToken,
    getKeyText,
} from './NoRawZIndex.utils.js'
import type { Rule } from 'eslint'
import type { PropertyNode } from './NoRawZIndex.types.js'

const Eslint = {
    NoRawZIndex9: {
        meta: {
            type: 'problem',
            docs: { description: ErrorMessage },
        },
        create(context) {
            const check = (node: PropertyNode): void => {
                if (isShorthand(node) || isObjectPattern(node)) return

                const key = getKeyText(node.key)
                const isRaw =
                    (key === TsKey && !isConstToken(node.value)) ||
                    (key === StyleKey && !isStyleToken(node.value))

                if (isRaw) context.report({ message: ErrorMessage, node })
            }

            return { Property: check }
        },
    } satisfies Rule.RuleModule,
}

export const Rules = { Eslint }
