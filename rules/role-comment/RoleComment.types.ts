import type { Nullable, Optional } from '../../common/utils/Generics/Generics.types.js'

/** The kind of comment a role expects. */
export type CommentKind = 'jsdoc' | 'simple' | 'none'

/** A tag a role's jsdoc must carry, where the declaration the comment sits above asks for it. */
export type CommentTag = 'param' | 'returns' | 'example' | 'template' | 'throws' | 'default'

/** Where a role's own comment sits, and whether the declarations above it carry their own. */
export type CommentPlacement = 'role' | 'members' | 'none'

/** What a role's comment must say, whether it may be left out, its kind, and its placement. */
export type CommentRule = {
    says: string
    optional: boolean
    kind: CommentKind
    placement: CommentPlacement
}

/** The parts of a comment these checks read. */
export type CommentLike = {
    type: string
    value: string
    loc?: Optional<LinesLike>
}

/** The parts of a statement an anchor reads. */
export type StatementLike = {
    type: string
    id?: Optional<{ type: string; name?: Optional<string> }>
    params?: Optional<{ type: string; name?: Optional<string> }[]>
    typeParameters?: Optional<{ params?: Optional<unknown[]> }>
    declarations?: Optional<
        { id?: Optional<{ name?: Optional<string> }>; init?: Optional<StatementLike> }[]
    >
    declaration?: Optional<Nullable<StatementLike>>
    /** A property's key and value, which is how an object literal's members are read. */
    key?: Optional<{ name?: Optional<string> }>
    value?: Optional<StatementLike>
    properties?: Optional<StatementLike[]>
    range?: Optional<[number, number]>
    loc?: Optional<LinesLike>
}

/** One declaration the checks read, and the name it is reported under. */
export type RoleCommentTarget = {
    anchor: StatementLike
    name: string
}

/** A node with the parent link the parser gives it, and the range ESLint measures it by. */
export type NodeWithParent = {
    type: string
    parent?: Nullable<NodeWithParent>
    range?: [number, number]
}

/** Where a node starts and ends. */
export type LinesLike = {
    start: { line: number }
    end: { line: number }
}

/** What the rule knows about one file: its role, the export it must declare, and that role's rule. */
export type RoleCommentEntry = {
    role: string
    expected: string
    rule: CommentRule
}
