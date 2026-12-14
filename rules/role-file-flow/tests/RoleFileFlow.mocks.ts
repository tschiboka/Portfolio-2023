import type { StatementLike } from '../RoleFileFlow.types'

const importStatement: StatementLike = { type: 'ImportDeclaration' }

const propsType: StatementLike = { type: 'TSTypeAliasDeclaration', id: { name: 'BlogProps' } }

const otherType: StatementLike = { type: 'TSTypeAliasDeclaration', id: { name: 'Wrapper' } }

const role: StatementLike = {
    type: 'VariableDeclaration',
    declarations: [{ id: { name: 'Blog' } }],
}

const helper: StatementLike = {
    type: 'VariableDeclaration',
    declarations: [{ id: { name: 'wrap' } }],
}

const reexport: StatementLike = { type: 'ExportNamedDeclaration' }

export const RoleFileFlowMocks = {
    importStatement,
    propsType,
    otherType,
    role,
    helper,
    reexport,
}
