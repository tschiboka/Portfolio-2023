import {
    CallHomes,
    DataHomes,
    ExemptRoles,
    FunctionHomes,
    JsxHomes,
    RoleHints,
    StyleHomes,
    TypeHomes,
} from './RoleFileFlow.constants.js'
import { getNameOf } from '../role.js'
import { isDefined, isObject, isArray } from '../../common/utils/Predicate/Predicate.js'
import type { Misplaced, Side, StatementLike } from './RoleFileFlow.types.js'
import type { Nullable } from '../../common/utils/Generics/Generics.types.js'

/**
 * True where this rule governs the file: the primary component, or any role chain with no exempt
 * segment. A chain is read segment by segment, so `queries.spec.utils` is left alone by `spec`.
 */
export const isGovernedRole = (role: string, expected: string): boolean =>
    role === expected ||
    !role.split('.').some((segment) => ExemptRoles.some((exempt) => exempt === segment))

/**
 * The shape a governed file reads by, named for the role it holds. A component alone carries a
 * props type above its body, so the line appears only where the role is one.
 */
export const buildShape = (expected: string, isComponent: boolean): string =>
    [
        'A role file reads, in this order:',
        '    <imports>',
        '    <comments, where they apply>',
        ...(isComponent ? [`    ${expected}Props, which only a component carries`] : []),
        `    ${expected}`,
        '    <exports>',
    ].join('\n')

/** The declaration a statement carries, which is the statement itself unless it is an export. */
const getDeclarationOf = (node: StatementLike): StatementLike => node.declaration ?? node

/** The name a statement binds, or its node type where it binds none. */
export const getStatementName = (node: StatementLike): string => getNameOf(node)

/** True where a statement is the role's own declaration. */
export const isRoleDeclaration = (node: StatementLike, expected: string): boolean => {
    const declaration = getDeclarationOf(node)
    if (declaration.type === 'VariableDeclaration')
        return (declaration.declarations ?? []).some((item) => item.id?.name === expected)

    return declaration.id?.name === expected
}

/** True where a statement is the component's own props type, the one declaration allowed above it. */
export const isPropsType = (node: StatementLike, expected: string): boolean =>
    node.type === 'TSTypeAliasDeclaration' && node.id?.name === `${expected}Props`

/** True where the tree holds a JSX element or fragment anywhere, `parent` links aside. */
const hasJsxOf = (node: unknown): boolean => {
    if (!isObject(node)) return false

    if (node.type === 'JSXElement' || node.type === 'JSXFragment') return true

    return Object.entries(node)
        .filter(([key]) => key !== 'parent')
        .some(([, value]) => (isArray(value) ? value.some(hasJsxOf) : hasJsxOf(value)))
}

/**
 * True where the file is a component: it declares its own props type, renders JSX, or is a `.tsx` at
 * all. A folder-named `.ts` module of plain calls is no component, so the component shape is not its.
 */
export const isComponentFile = (
    body: StatementLike[],
    expected: string,
    node: unknown,
    fileName: string,
): boolean =>
    fileName.endsWith('.tsx') ||
    body.some((statement) => isPropsType(statement, expected)) ||
    hasJsxOf(node)

/** True where a statement is an export, the only kind allowed to follow the role. */
export const isExport = (node: StatementLike): boolean =>
    node.type === 'ExportNamedDeclaration' ||
    node.type === 'ExportDefaultDeclaration' ||
    node.type === 'ExportAllDeclaration'

/** True where a statement may sit above the role: an import, or the component's own props type. */
const isAllowedAbove = (node: StatementLike, expected: string, isComponent: boolean): boolean =>
    node.type === 'ImportDeclaration' || (isComponent && isPropsType(node, expected))

/** The role a name states it belongs to, or `null` where the name says nothing about it. */
export const getHomedRole = (name: string): Nullable<string> => {
    const lowered = name.toLowerCase()
    const suffix = Object.keys(RoleHints)
        .filter((candidate) => lowered.endsWith(candidate))
        .sort((left, right) => right.length - left.length)[0]

    return isDefined(suffix) ? RoleHints[suffix] : null
}

/** True where the bound value is a function rather than a value of its own. */
const isFunctionInit = (type: string): boolean =>
    type === 'ArrowFunctionExpression' || type === 'FunctionExpression'

/** True where the bound value is a call, which could belong to a helper, a service or a repository. */
const isCallInit = (type: string): boolean =>
    type === 'CallExpression' || type === 'NewExpression' || type === 'AwaitExpression'

/** The homes a statement's shape could take, before its name is asked. */
const getShapeHomes = (node: StatementLike): readonly string[] => {
    if (node.type === 'TSTypeAliasDeclaration' || node.type === 'TSInterfaceDeclaration')
        return TypeHomes

    const init = getDeclarationOf(node).declarations?.[0]?.init
    if (init?.body?.type === 'JSXElement') return JsxHomes
    if (init?.body?.type === 'ObjectExpression') return StyleHomes
    if (isDefined(init) && isCallInit(init.type)) return CallHomes
    if (isDefined(init) && !isFunctionInit(init.type)) return DataHomes

    return FunctionHomes
}

/** The sibling files that could take a misplaced statement, named for the feature. */
export const getHomesOf = (stem: string, node: StatementLike): string => {
    const hinted = getHomedRole(getStatementName(node))
    const roles = isDefined(hinted) ? [hinted] : getShapeHomes(node)
    const names = roles.map((role) =>
        role === 'components' ? '`components/`' : `${stem}.${role}.ts`,
    )

    if (names.length === 1) return names[0]

    return `${names.slice(0, -1).join(', ')} or ${names[names.length - 1]}`
}

/** Where a statement sits in the flow, named by the side of the role it fell on. */
const toMisplaced =
    (side: Side, stem: string) =>
    (node: StatementLike): Misplaced => ({
        node,
        name: getStatementName(node),
        homes: getHomesOf(stem, node),
        side,
    })

/**
 * Every statement outside the flow, on either side of the role.
 *
 * A file with no role declaration reports nothing: that absence belongs to `role-export-name`.
 */
export const getOffenders = (
    body: StatementLike[],
    expected: string,
    stem: string,
    isComponent: boolean,
): Misplaced[] => {
    const index = body.findIndex((statement) => isRoleDeclaration(statement, expected))
    if (index === -1) return []

    const above = body
        .slice(0, index)
        .filter((statement) => !isAllowedAbove(statement, expected, isComponent))
        .map(toMisplaced('above', stem))

    const below = body
        .slice(index + 1)
        .filter((statement) => !isExport(statement))
        .map(toMisplaced('below', stem))

    return [...above, ...below]
}
