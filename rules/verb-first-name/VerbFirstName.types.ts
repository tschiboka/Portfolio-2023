import type { Rule } from 'eslint'
import type { Defined } from '../../common/utils/Generics/Generics.types.js'

/** The declarator node the parser hands over, taken from the listener's own signature. */
export type DeclaratorNode = Parameters<Defined<Rule.NodeListener['VariableDeclarator']>>[0]

/** The parts of a declarator the rule reads: the name it binds and the value it binds to it. */
export type DeclarationLike = {
    id?: { type: string; name?: string }
    init?: { type: string }
}

/** The parts of a property the rule reads: the name it is keyed by and the value it binds. */
export type PropertyLike = {
    key?: { type: string; name?: string }
    value?: { type: string }
    computed?: boolean
    kind?: string
}

/** The parts of a member the walk reads: what it is, and the name it owns. */
export type OwnerLike = {
    type?: string
    computed?: boolean
    key?: { type: string; name?: string }
    id?: { type: string; name?: string }
    parent?: OwnerLike
}
