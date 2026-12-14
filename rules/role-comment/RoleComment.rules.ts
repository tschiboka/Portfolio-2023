import {
    DefaultMessage,
    Description,
    DetachedMessage,
    ExampleMessage,
    ExportMessage,
    MissingMessage,
    ParamMessage,
    ReturnsMessage,
    StrayMessage,
    TemplateMessage,
    ThrowsMessage,
    WrongKindMessage,
} from './RoleComment.constants.js'
import {
    getCommentTargetsOf,
    getEntryOf,
    getFunctionOf,
    getLeadingCommentOf,
    getMemberStatementsOf,
    getObjectKeysOf,
    getParamTagsOf,
    getRoleStatementOf,
    getStrayIndexes,
    getTagNamesOf,
    getTagsOfRole,
    isDetachedFrom,
    isJsdoc,
} from './RoleComment.utils.js'
import { getFileNameOf } from '../role.js'
import { isDefined, isNonEmpty, isNull, isNullish } from '../../common/utils/Predicate/Predicate.js'
import type { Rule } from 'eslint'
import type {
    CommentLike,
    CommentTag,
    NodeWithParent,
    RoleCommentTarget,
    StatementLike,
} from './RoleComment.types.js'
import type { Nullable } from '../../common/utils/Generics/Generics.types.js'

/** The node types that open a function. */
const FunctionTypes = ['ArrowFunctionExpression', 'FunctionExpression', 'FunctionDeclaration']

/** The function a node sits directly in, which owns the `return` and the `throw` inside it. */
const getOwnerFunctionOf = (node: NodeWithParent): Nullable<NodeWithParent> => {
    const parent = node.parent
    if (isNullish(parent)) return null
    if (FunctionTypes.some((type) => type === parent.type)) return parent

    return getOwnerFunctionOf(parent)
}

const Eslint = {
    RoleComment9: {
        meta: {
            type: 'suggestion',
            schema: [],
            docs: { description: Description },
            messages: {
                missing: MissingMessage,
                wrongKind: WrongKindMessage,
                detached: DetachedMessage,
                stray: StrayMessage,
                param: ParamMessage,
                returns: ReturnsMessage,
                example: ExampleMessage,
                template: TemplateMessage,
                throws: ThrowsMessage,
                default: DefaultMessage,
                export: ExportMessage,
            },
        },
        create(context) {
            const entry = getEntryOf(getFileNameOf(context.filename))
            if (isNull(entry)) return {}

            const { expected, rule } = entry
            const { kind, optional, placement, says } = rule
            const source = context.sourceCode
            const roleTags = getTagsOfRole(entry.role, rule)
            const returning = new Set<StatementLike>()
            const throwing = new Set<StatementLike>()
            const rendering = new Set<StatementLike>()
            let targets: RoleCommentTarget[] = []
            let comments: Nullable<CommentLike>[] = []

            const getCommentOf = (anchor: StatementLike): Nullable<CommentLike> =>
                getLeadingCommentOf(
                    source.getCommentsBefore(
                        anchor as unknown as Rule.Node,
                    ) as unknown as CommentLike[],
                )

            /**
             * The targets a role asks of the file: the members it declares above itself, or — where
             * a `members` role holds none and carries no comment of its own — the keys of the
             * object it binds, so a folded helper documents itself where it sits. A `role` role
             * always has its own place to document, so it never falls through to the keys.
             */
            const getTargetsOf = (
                body: StatementLike[],
                statement: StatementLike,
            ): RoleCommentTarget[] => {
                const asked = getCommentTargetsOf(body, statement, placement, expected)
                if (placement !== 'members') return asked
                if (asked.length !== 1 || asked[0]?.anchor !== statement) return asked
                if (!isNull(getCommentOf(statement))) return asked

                const keys = getObjectKeysOf(statement)
                if (!isNonEmpty(keys)) return asked

                return keys.map((anchor) => ({ anchor, name: anchor.key?.name ?? anchor.type }))
            }

            const reportMissingTag = (
                tag: CommentTag,
                node: Rule.Node,
                name: string,
                param?: string,
            ): void =>
                context.report({
                    messageId: tag,
                    node,
                    data: isDefined(param) ? { expected: name, name: param } : { expected: name },
                })

            const reportTags = (
                { anchor, name }: RoleCommentTarget,
                comment: CommentLike,
            ): void => {
                const node = anchor as unknown as Rule.Node
                const tags = getTagNamesOf(comment)
                const fn = getFunctionOf(anchor)

                if (isDefined(fn)) {
                    const paramTags = getParamTagsOf(comment)
                    const params = fn.params ?? []

                    params.forEach((param, index) => {
                        if (index < paramTags.length) return

                        reportMissingTag('param', node, name, param.name ?? 'props')
                    })

                    if ((fn.typeParameters?.params?.length ?? 0) > 0 && !tags.includes('template'))
                        reportMissingTag('template', node, name)
                }

                if (
                    roleTags.includes('returns') &&
                    returning.has(anchor) &&
                    !tags.includes('returns')
                )
                    reportMissingTag('returns', node, name)

                if (
                    roleTags.includes('example') &&
                    rendering.has(anchor) &&
                    !tags.includes('example')
                )
                    reportMissingTag('example', node, name)

                if (roleTags.includes('default') && !tags.includes('default'))
                    reportMissingTag('default', node, name)

                if (throwing.has(anchor) && !tags.includes('throws'))
                    reportMissingTag('throws', node, name)
            }

            const reportTarget = (
                target: RoleCommentTarget,
                comment: Nullable<CommentLike>,
            ): void => {
                const node = target.anchor as unknown as Rule.Node

                if (isNull(comment)) {
                    if (!optional)
                        context.report({
                            messageId: 'missing',
                            node,
                            data: { expected: target.name, kind, says },
                        })

                    return
                }

                if (target.anchor.loc && isDetachedFrom(comment, target.anchor.loc)) {
                    context.report({ messageId: 'detached', node, data: { expected: target.name } })

                    return
                }

                const matches = kind === 'jsdoc' ? isJsdoc(comment) : !isJsdoc(comment)
                if (!matches) {
                    context.report({
                        messageId: 'wrongKind',
                        node,
                        data: { expected: target.name, kind, says },
                    })

                    return
                }

                if (kind === 'jsdoc') reportTags(target, comment)
            }

            const reportNamespace = (statement: StatementLike, hasMembers: boolean): void => {
                if (placement !== 'members' || !hasMembers) return
                if (isNull(getCommentOf(statement))) return

                context.report({
                    messageId: 'export',
                    node: statement as unknown as Rule.Node,
                    data: { expected },
                })
            }

            /**
             * Marks the target whose own function encloses a node — a `return` inside a nested
             * callback belongs to that callback, never to the declaration it sits in.
             */
            const mark = (marked: Set<StatementLike>, node: Rule.Node): void => {
                const owner = getOwnerFunctionOf(node)
                const range = owner?.range
                if (!isDefined(range)) return

                targets
                    .filter(({ anchor }) => {
                        const own = getFunctionOf(anchor)?.range

                        return isDefined(own) && own[0] === range[0]
                    })
                    .forEach(({ anchor }) => marked.add(anchor))
            }

            return {
                Program(node) {
                    const body = (node as unknown as { body?: StatementLike[] }).body ?? []
                    const all = source.getAllComments() as unknown as CommentLike[]
                    const statement = getRoleStatementOf(body, expected)

                    targets = isNull(statement) ? [] : getTargetsOf(body, statement)
                    comments = targets.map(({ anchor }) => getCommentOf(anchor))

                    if (!isNull(statement))
                        reportNamespace(
                            statement,
                            isNonEmpty(getMemberStatementsOf(body, statement)),
                        )

                    getStrayIndexes(all, body)
                        .filter((index) => !comments.includes(all[index]))
                        .forEach((index) =>
                            context.report({
                                messageId: 'stray',
                                loc: { line: all[index].loc?.start.line ?? 1, column: 0 },
                            }),
                        )
                },
                ReturnStatement(node) {
                    if (isDefined(node.argument)) mark(returning, node)
                },
                ThrowStatement(node) {
                    mark(throwing, node)
                },
                JSXElement(node: Rule.Node) {
                    mark(rendering, node)
                },
                JSXFragment(node: Rule.Node) {
                    mark(rendering, node)
                },
                'Program:exit'() {
                    targets.forEach((target, index) => reportTarget(target, comments[index]))
                },
            }
        },
    } satisfies Rule.RuleModule,
}

export const Rules = { Eslint }
