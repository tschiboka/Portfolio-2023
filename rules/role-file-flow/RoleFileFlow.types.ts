import type { Nullable, Optional } from '../../common/utils/Generics/Generics.types.js'

/** The name an identifier carries, which is all this rule reads from one. */
export type NameLike = {
    name?: Optional<string>
}

/** One declarator in a variable statement, read for its name and the value it binds. */
export type DeclaratorLike = {
    id?: Optional<NameLike>
    init?: Optional<InitLike>
}

/** A bound value, read only for its node type and the shape its body returns. */
export type InitLike = {
    type: string
    body?: Optional<{ type: string }>
}

/** A statement, read for the handful of fields the flow checks. */
export type StatementLike = {
    type: string
    id?: Optional<NameLike>
    declarations?: Optional<DeclaratorLike[]>
    declaration?: Optional<Nullable<StatementLike>>
}

/** Which side of the role a misplaced statement sits on. */
export type Side = 'above' | 'below'

/** A statement outside the flow, with the name it reports by and the homes it could take. */
export type Misplaced = {
    node: StatementLike
    name: string
    homes: string
    side: Side
}
