import { DirectivePattern, RoleComments } from './RoleComment.constants.js'
import { getExpectationFor } from '../role-export-name/RoleExportName.utils.js'
import { getFileNameOf, getLastSegmentOf, getNameOf, getStemOf } from '../role.js'
import { isDefined, isNonEmpty, isNull } from '../../common/utils/Predicate/Predicate.js'
import type {
    CommentLike,
    CommentPlacement,
    CommentRule,
    CommentTag,
    LinesLike,
    RoleCommentEntry,
    RoleCommentTarget,
    StatementLike,
} from './RoleComment.types.js'
import type { Nullable } from '../../common/utils/Generics/Generics.types.js'

/** The role a file is read as: its last segment, or `primary` where the file carries none. */
export const getRoleOf = (fileName: string): string => {
    const name = getFileNameOf(fileName)
    const segment = getLastSegmentOf(name)

    return segment === getStemOf(name) ? 'primary' : segment
}

/** True where a file's name carries a `spec` segment, which puts it outside the table: a test names its own cases. */
const isSpecFile = (fileName: string): boolean =>
    getFileNameOf(fileName)
        .split('.')
        .some((segment) => segment === 'spec')

/**
 * What the rule knows about a file, or `null` where it governs nothing: no role, no export, a spec
 * file, or a role the table marks `none`.
 */
export const getEntryOf = (fileName: string): Nullable<RoleCommentEntry> => {
    if (isSpecFile(fileName)) return null

    const role = getRoleOf(fileName)
    const rule = RoleComments[role]
    if (!isDefined(rule) || rule.kind === 'none') return null

    const expectation = getExpectationFor(getFileNameOf(fileName))
    if (isNull(expectation)) return null

    return { role, expected: expectation.expected, rule }
}

/** The declaration a statement carries, which is the statement itself unless it is an export. */
const getDeclarationOf = (node: StatementLike): StatementLike => node.declaration ?? node

/** The statements that carry prose of their own. */
const DocumentableTypes = ['VariableDeclaration', 'FunctionDeclaration', 'ClassDeclaration']

/**
 * True where a statement is a declaration worth a comment.
 *
 * An import, a local type and a bare re-export say where code came from, and a destructure binds
 * parts of another value rather than naming something new.
 */
const isDocumentable = (node: StatementLike): boolean => {
    if (node.type === 'ExportNamedDeclaration')
        return isDefined(node.declaration) && isDocumentable(node.declaration)

    if (!DocumentableTypes.some((type) => type === node.type)) return false
    if (node.type !== 'VariableDeclaration') return true

    return (node.declarations ?? []).some(({ id }) => isDefined(id?.name))
}

/** The declarations a role that places its comments on its members asks, the role itself aside. */
export const getMemberStatementsOf = (
    body: StatementLike[],
    role: StatementLike,
): StatementLike[] => {
    const name = getNameOf(role)

    return body.filter((node) => getNameOf(node) !== name && isDocumentable(node))
}

/**
 * The declarations a role's comment checks read, and the name each is reported under.
 *
 * A role that places its comments on its members asks every declaration the file holds, because a
 * name keyed in an object is a reference to a declaration, never prose of its own; every other role
 * asks once, of the declaration that names it.
 */
export const getCommentTargetsOf = (
    body: StatementLike[],
    statement: StatementLike,
    placement: CommentPlacement,
    expected: string,
): RoleCommentTarget[] => {
    const members = placement === 'members' ? getMemberStatementsOf(body, statement) : []
    if (!isNonEmpty(members)) return [{ anchor: statement, name: expected }]

    return members.map((anchor) => ({ anchor, name: getNameOf(anchor) }))
}

/**
 * The keys a role's object literal holds, which document themselves the way a file's members do.
 * Empty where the role binds anything but an object.
 */
export const getObjectKeysOf = (statement: StatementLike): StatementLike[] => {
    const init = getDeclarationOf(statement).declarations?.[0]?.init
    if (init?.type !== 'ObjectExpression') return []

    return init.properties ?? []
}

/** True where a statement is the declaration that names the role. */
export const isRoleDeclaration = (node: StatementLike, expected: string): boolean => {
    const declaration = getDeclarationOf(node)
    if (declaration.type === 'VariableDeclaration')
        return (declaration.declarations ?? []).some((item) => item.id?.name === expected)

    return declaration.id?.name === expected
}

/** The statement that names the role, or `null` where the file declares none. */
export const getRoleStatementOf = (
    body: StatementLike[],
    expected: string,
): Nullable<StatementLike> => {
    const statement = body.find((item) => isRoleDeclaration(item, expected))

    return isDefined(statement) ? statement : null
}

/** True where a comment is a jsdoc block rather than a line. */
export const isJsdoc = (comment: CommentLike): boolean =>
    comment.type === 'Block' && comment.value.startsWith('*')

/** True where a comment configures a tool rather than describing the code. */
export const isDirective = (comment: CommentLike): boolean => DirectivePattern.test(comment.value)

/** True where a blank line sits between the end of a comment and the start of a node. */
export const isDetachedFrom = (comment: CommentLike, node: LinesLike): boolean => {
    if (!isDefined(comment.loc)) return false

    return node.start.line - comment.loc.end.line > 1
}

/**
 * True where a comment belongs to a top-level statement: directly above it, or trailing on its last
 * line. A comment above nothing at all belongs to nothing.
 */
export const isAttachedTo = (comment: CommentLike, body: StatementLike[]): boolean => {
    if (!isDefined(comment.loc)) return false

    return body.some((statement) => {
        if (!isDefined(statement.loc)) return false
        const above = statement.loc.start.line === comment.loc!.end.line + 1
        const trailing = statement.loc.end.line === comment.loc!.start.line

        return above || trailing
    })
}

/** True where a comment sits inside a statement, so it belongs to something the statement holds. */
const isWithinBody = (comment: CommentLike, body: StatementLike[]): boolean => {
    if (!isDefined(comment.loc)) return false

    const start = comment.loc.start.line
    const end = comment.loc.end.line

    return body.some((statement) => {
        if (!isDefined(statement.loc)) return false

        return start >= statement.loc.start.line && end <= statement.loc.end.line
    })
}

/** True where a comment can belong to a statement: an import is a path, never a declaration. */
const isAttachable = (node: StatementLike): boolean => node.type !== 'ImportDeclaration'

/** The indexes of the comments a file carries that belong to no statement, directives aside. */
export const getStrayIndexes = (comments: CommentLike[], body: StatementLike[]): number[] => {
    const attachable = body.filter(isAttachable)

    return comments.reduce<number[]>((strays, comment, index) => {
        if (
            isDirective(comment) ||
            isAttachedTo(comment, attachable) ||
            isWithinBody(comment, body)
        )
            return strays

        return [...strays, index]
    }, [])
}

/** The comment the checks read: the last one directly above the statement, a directive aside. */
export const getLeadingCommentOf = (comments: CommentLike[]): Nullable<CommentLike> => {
    const described = comments.filter((comment) => !isDirective(comment))
    if (!isNonEmpty(described)) return null

    return described[described.length - 1]
}

/** The tags a comment carries, each by name. */
export const getTagNamesOf = (comment: CommentLike): string[] =>
    comment.value.match(/@[A-Za-z]+/g)?.map((tag) => tag.slice(1)) ?? []

/** The names the `@param` tags of a comment carry. */
export const getParamTagsOf = (comment: CommentLike): string[] =>
    (comment.value.match(/@param\s+([A-Za-z_$][\w$]*)/g) ?? []).map((tag) => tag.split(/\s+/)[1])

/** The function a statement declares, or `null` where it declares a value. */
export const getFunctionOf = (statement: StatementLike): Nullable<StatementLike> => {
    const declaration = getDeclarationOf(statement)
    const init = declaration.declarations?.[0]?.init

    if (isDefined(init))
        return init.type === 'ArrowFunctionExpression' || init.type === 'FunctionExpression'
            ? init
            : null

    return declaration.type === 'FunctionDeclaration' ? declaration : null
}

/** True where a line falls inside a statement, so the statement holds it. */
export const isWithin = (statement: StatementLike, line: number): boolean => {
    if (!isDefined(statement.loc)) return false

    return line >= statement.loc.start.line && line <= statement.loc.end.line
}

/** The tags a role's jsdoc carries before the declaration decides which of them apply. */
export const getTagsOfRole = (role: string, rule: CommentRule): CommentTag[] => {
    if (rule.kind !== 'jsdoc') return []
    if (role === 'primary') return ['param', 'example']
    if (role === 'context') return ['default']

    return ['param', 'returns']
}
