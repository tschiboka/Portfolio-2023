import { describe, expect, it } from 'vitest'
import { RoleFileFlowMocks } from './RoleFileFlow.mocks'
import { ExemptRoles, RoleHints, UnhintedRoles } from '../RoleFileFlow.constants'
import {
    buildShape,
    getHomedRole,
    getHomesOf,
    getOffenders,
    getStatementName,
    isExport,
    isGovernedRole,
    isPropsType,
    isRoleDeclaration,
} from '../RoleFileFlow.utils'
import { RoleExportTokenMap } from '../../constants'
import { getFileNameOf, getStemOf } from '../../role'

const { importStatement, propsType, otherType, role, helper, reexport } = RoleFileFlowMocks

describe('buildShape', () => {
    it('should show the props line for a component', () =>
        expect(buildShape('Blog', true)).toBe(
            [
                'A role file reads, in this order:',
                '    <imports>',
                '    <comments, where they apply>',
                '    BlogProps, which only a component carries',
                '    Blog',
                '    <exports>',
            ].join('\n'),
        ))

    it('should leave the props line out for any other role', () =>
        expect(buildShape('BlogUtils', false)).toBe(
            [
                'A role file reads, in this order:',
                '    <imports>',
                '    <comments, where they apply>',
                '    BlogUtils',
                '    <exports>',
            ].join('\n'),
        ))
})

describe('getStemOf', () =>
    it.each([
        ['Blog.tsx', 'Blog'],
        ['Blog.constants.ts', 'Blog'],
        ['Visit.queries.spec.utils.tsx', 'Visit'],
    ])('should read %s as %s', (fileName, stem) => expect(getStemOf(fileName)).toBe(stem)))

describe('isGovernedRole', () =>
    it.each([
        ['Blog', 'Blog', true],
        ['service', 'BlogService', true],
        ['queries.spec.utils', 'VisitQueriesTestUtils', false],
        ['spec.utils', 'BlogTestUtils', false],
        ['queries', 'BlogQueries', false],
    ])('should read %s against %s as governed: %s', (role, expected, governed) =>
        expect(isGovernedRole(role, expected)).toBe(governed),
    ))

describe('getFileNameOf', () =>
    it.each([
        ['src/app/Blog/Blog.tsx', 'Blog.tsx'],
        ['C:\\repo\\src\\Blog.tsx', 'Blog.tsx'],
        ['Blog.tsx', 'Blog.tsx'],
        ['', ''],
    ])('should read %s as %s', (path, name) => expect(getFileNameOf(path)).toBe(name)))

describe('getStatementName', () => {
    it('should read the name a variable binds', () => expect(getStatementName(helper)).toBe('wrap'))

    it('should read a function name', () =>
        expect(getStatementName({ type: 'FunctionDeclaration', id: { name: 'wrap' } })).toBe(
            'wrap',
        ))

    it('should read through an export to its declaration', () =>
        expect(getStatementName({ type: 'ExportNamedDeclaration', declaration: role })).toBe(
            'Blog',
        ))

    it('should answer the node type where nothing is bound', () =>
        expect(getStatementName({ type: 'ExpressionStatement' })).toBe('ExpressionStatement'))
})

describe('isRoleDeclaration', () => {
    it('should accept the variable that binds the role', () =>
        expect(isRoleDeclaration(role, 'Blog')).toBe(true))

    it('should accept a function that binds the role', () =>
        expect(
            isRoleDeclaration({ type: 'FunctionDeclaration', id: { name: 'Blog' } }, 'Blog'),
        ).toBe(true))

    it('should accept a role behind an export', () =>
        expect(
            isRoleDeclaration({ type: 'ExportNamedDeclaration', declaration: role }, 'Blog'),
        ).toBe(true))

    it('should refuse another name', () => expect(isRoleDeclaration(helper, 'Blog')).toBe(false))
})

describe('isPropsType', () => {
    it('should accept the component props type', () =>
        expect(isPropsType(propsType, 'Blog')).toBe(true))

    it('should refuse another type', () => expect(isPropsType(otherType, 'Blog')).toBe(false))

    it('should refuse a props type of another role', () =>
        expect(isPropsType(propsType, 'Forms')).toBe(false))
})

describe('isExport', () => {
    it.each(['ExportNamedDeclaration', 'ExportDefaultDeclaration', 'ExportAllDeclaration'])(
        'should accept %s',
        (type) => expect(isExport({ type })).toBe(true),
    )

    it.each(['ImportDeclaration', 'VariableDeclaration', 'ExpressionStatement'])(
        'should refuse %s',
        (type) => expect(isExport({ type })).toBe(false),
    )
})

describe('getHomedRole', () =>
    it.each([
        ['defaults', 'defaults'],
        ['frameworkOptions', 'options'],
        ['pillColorMap', null],
        ['getCellStyle', 'styles'],
        ['skillColumns', 'columns'],
        ['toPillColor', null],
        ['blogRouter', 'router'],
        ['usersRepository', 'repository'],
        ['categoryService', 'service'],
        ['baseMock', 'mocks'],
        ['activityMockHandlers', 'mockHandlers'],
        ['parseMiddleware', 'middleware'],
        ['jsSortingCode', 'code'],
    ])('should read %s as %s', (name, role) => expect(getHomedRole(name)).toBe(role)))

describe('getHomesOf', () => {
    it('should name the one file a name states', () =>
        expect(
            getHomesOf('Forms', {
                type: 'VariableDeclaration',
                declarations: [
                    { id: { name: 'frameworkOptions' }, init: { type: 'ArrayExpression' } },
                ],
            }),
        ).toBe('Forms.options.ts'))

    it('should name the one file a name states, before asking its shape', () =>
        expect(
            getHomesOf('Blog', {
                type: 'VariableDeclaration',
                declarations: [
                    {
                        id: { name: 'getCellStyle' },
                        init: {
                            type: 'ArrowFunctionExpression',
                            body: { type: 'ObjectExpression' },
                        },
                    },
                ],
            }),
        ).toBe('Blog.styles.ts'))

    it('should offer the style siblings when the name stays silent', () =>
        expect(
            getHomesOf('Blog', {
                type: 'VariableDeclaration',
                declarations: [
                    {
                        id: { name: 'wrap' },
                        init: {
                            type: 'ArrowFunctionExpression',
                            body: { type: 'ObjectExpression' },
                        },
                    },
                ],
            }),
        ).toBe('Blog.styles.ts or Blog.selectors.ts'))

    it('should name the function siblings for a helper', () =>
        expect(
            getHomesOf('Blog', {
                type: 'VariableDeclaration',
                declarations: [
                    { id: { name: 'toPillColor' }, init: { type: 'ArrowFunctionExpression' } },
                ],
            }),
        ).toBe('Blog.utils.ts, Blog.selectors.ts or Blog.transformers.ts'))

    it('should name every home a literal could take', () =>
        expect(
            getHomesOf('Blog', {
                type: 'VariableDeclaration',
                declarations: [{ id: { name: 'wrapItems' }, init: { type: 'ArrayExpression' } }],
            }),
        ).toBe(
            'Blog.constants.ts, Blog.data.ts, Blog.options.ts, Blog.config.ts or Blog.defaults.ts',
        ))

    it('should name the folder for a second component', () =>
        expect(
            getHomesOf('Blog', {
                type: 'VariableDeclaration',
                declarations: [
                    {
                        id: { name: 'Card' },
                        init: { type: 'ArrowFunctionExpression', body: { type: 'JSXElement' } },
                    },
                ],
            }),
        ).toBe('`components/`'))

    it('should name the types file for a type', () =>
        expect(getHomesOf('Blog', otherType)).toBe('Blog.types.ts'))

    it('should name the function siblings for a bare function declaration', () =>
        expect(getHomesOf('Blog', { type: 'FunctionDeclaration', id: { name: 'wrap' } })).toBe(
            'Blog.utils.ts, Blog.selectors.ts or Blog.transformers.ts',
        ))

    it.each(['CallExpression', 'NewExpression', 'AwaitExpression'])(
        'should name the call siblings for a %s-bound value',
        (type) =>
            expect(
                getHomesOf('Blog', {
                    type: 'VariableDeclaration',
                    declarations: [{ id: { name: 'wrap' }, init: { type } }],
                }),
            ).toBe('Blog.utils.ts, Blog.service.ts or Blog.repository.ts'),
    )

    it('should name the one file a server name states', () =>
        expect(
            getHomesOf('Blog', {
                type: 'VariableDeclaration',
                declarations: [
                    { id: { name: 'usersRepository' }, init: { type: 'CallExpression' } },
                ],
            }),
        ).toBe('Blog.repository.ts'))
})

describe('getOffenders', () => {
    it('should accept imports then the role', () =>
        expect(getOffenders([importStatement, role], 'Blog', 'Blog', true)).toEqual([]))

    it('should accept one props type above the component', () =>
        expect(getOffenders([importStatement, propsType, role], 'Blog', 'Blog', true)).toEqual([]))

    it('should refuse a props type above a role that is no component', () =>
        expect(
            getOffenders([propsType, role], 'Blog', 'Blog', false).map(({ side }) => side),
        ).toEqual(['above']))

    it('should refuse a helper above the role', () =>
        expect(getOffenders([helper, role], 'Blog', 'Blog', true)).toMatchObject([
            { node: helper, name: 'wrap', side: 'above' },
        ]))

    it('should refuse a helper below the role', () =>
        expect(getOffenders([role, helper], 'Blog', 'Blog', true)).toMatchObject([
            { node: helper, name: 'wrap', side: 'below' },
        ]))

    it('should accept an export below the role', () =>
        expect(getOffenders([role, reexport], 'Blog', 'Blog', true)).toEqual([]))

    it('should refuse statements on both sides', () =>
        expect(
            getOffenders([helper, role, helper], 'Blog', 'Blog', true).map(({ side }) => side),
        ).toEqual(['above', 'below']))

    it('should report nothing where no role is declared', () =>
        expect(getOffenders([helper], 'Blog', 'Blog', true)).toEqual([]))
})

describe('the role tables', () => {
    it.each([...ExemptRoles])('should exempt only a role that exists: %s', (exempt) =>
        expect(
            exempt.split('.').every((part) => Object.keys(RoleExportTokenMap).includes(part)),
        ).toBe(true),
    )

    it.each(
        Object.keys(RoleExportTokenMap).filter(
            (role) => !UnhintedRoles.some((unhinted) => unhinted === role),
        ),
    )('should hint the role %s with its own name', (role) =>
        expect(RoleHints[role.toLowerCase()]).toBe(role),
    )
})
