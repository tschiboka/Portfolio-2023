import { describe, expect, it } from 'vitest'
import { ExtraCommentRoles, RoleComments } from '../RoleComment.constants'
import {
    getCommentTargetsOf,
    getEntryOf,
    getFunctionOf,
    getLeadingCommentOf,
    getMemberStatementsOf,
    getParamTagsOf,
    getRoleOf,
    getRoleStatementOf,
    getStrayIndexes,
    getTagNamesOf,
    getTagsOfRole,
    isAttachedTo,
    isDetachedFrom,
    isDirective,
    isJsdoc,
    isRoleDeclaration,
    isWithin,
} from '../RoleComment.utils'
import { RoleExportTokenMap } from '../../constants'

describe('getRoleOf', () =>
    it.each([
        ['Blog.tsx', 'primary'],
        ['src/app/Blog/Blog.tsx', 'primary'],
        ['Blog.constants.ts', 'constants'],
        ['Visit.queries.spec.utils.tsx', 'utils'],
    ])('should read %s as %s', (fileName, role) => expect(getRoleOf(fileName)).toBe(role)))

describe('getEntryOf', () => {
    it('should expect a jsdoc above a component', () =>
        expect(getEntryOf('src/app/Blog/Blog.tsx')).toMatchObject({
            role: 'primary',
            expected: 'Blog',
        }))

    it('should expect a doc above a grouped role', () =>
        expect(getEntryOf('src/app/Blog/Blog.utils.ts')).toMatchObject({
            role: 'utils',
            expected: 'BlogUtils',
        }))

    it('should leave a role the table marks none alone', () =>
        expect(getEntryOf('src/app/Blog/Blog.types.ts')).toBeNull())

    it('should leave a file that names no role alone', () =>
        expect(getEntryOf('src/main.ts')).toBeNull())

    it('should leave a spec chain alone', () =>
        expect(getEntryOf('src/app/Blog/Blog.queries.spec.utils.tsx')).toBeNull())
})

describe('isJsdoc', () => {
    it('should accept a jsdoc block', () =>
        expect(isJsdoc({ type: 'Block', value: '* The blog. ' })).toBe(true))

    it('should refuse a plain block', () =>
        expect(isJsdoc({ type: 'Block', value: ' The blog. ' })).toBe(false))

    it('should refuse a line comment', () =>
        expect(isJsdoc({ type: 'Line', value: ' The blog.' })).toBe(false))
})

describe('isDirective', () => {
    it.each(['eslint-disable no-console', ' @ts-ignore', 'prettier-ignore'])(
        'should accept %s',
        (value) => expect(isDirective({ type: 'Block', value })).toBe(true),
    )

    it('should refuse prose', () =>
        expect(isDirective({ type: 'Line', value: ' The blog screen.' })).toBe(false))
})

describe('isDetachedFrom', () => {
    it('should refuse a comment that ends on the line above', () =>
        expect(
            isDetachedFrom(
                {
                    type: 'Block',
                    value: '* The blog. ',
                    loc: { start: { line: 1 }, end: { line: 1 } },
                },
                { start: { line: 2 }, end: { line: 2 } },
            ),
        ).toBe(false))

    it('should accept a comment with a blank line beneath it', () =>
        expect(
            isDetachedFrom(
                {
                    type: 'Block',
                    value: '* The blog. ',
                    loc: { start: { line: 1 }, end: { line: 1 } },
                },
                { start: { line: 3 }, end: { line: 3 } },
            ),
        ).toBe(true))
})

describe('isAttachedTo', () => {
    it('should accept a comment directly above a statement', () =>
        expect(
            isAttachedTo(
                {
                    type: 'Line',
                    value: ' The groups.',
                    loc: { start: { line: 1 }, end: { line: 1 } },
                },
                [{ type: 'VariableDeclaration', loc: { start: { line: 2 }, end: { line: 2 } } }],
            ),
        ).toBe(true))

    it('should accept a comment trailing on a statement', () =>
        expect(
            isAttachedTo(
                { type: 'Line', value: ' why', loc: { start: { line: 2 }, end: { line: 2 } } },
                [{ type: 'VariableDeclaration', loc: { start: { line: 1 }, end: { line: 2 } } }],
            ),
        ).toBe(true))

    it('should refuse a comment attached to nothing', () =>
        expect(
            isAttachedTo(
                { type: 'Line', value: ' floating', loc: { start: { line: 3 }, end: { line: 3 } } },
                [{ type: 'VariableDeclaration', loc: { start: { line: 1 }, end: { line: 1 } } }],
            ),
        ).toBe(false))
})

describe('getStrayIndexes', () => {
    it('should leave a comment inside a declaration alone', () =>
        expect(
            getStrayIndexes(
                [{ type: 'Line', value: ' inside', loc: { start: { line: 2 }, end: { line: 2 } } }],
                [{ type: 'VariableDeclaration', loc: { start: { line: 1 }, end: { line: 4 } } }],
            ),
        ).toEqual([]))

    it('should name a comment above an import, which takes none', () =>
        expect(
            getStrayIndexes(
                [{ type: 'Line', value: ' header', loc: { start: { line: 1 }, end: { line: 1 } } }],
                [{ type: 'ImportDeclaration', loc: { start: { line: 2 }, end: { line: 2 } } }],
            ),
        ).toEqual([0]))

    it('should name a comment that floats free', () =>
        expect(
            getStrayIndexes(
                [
                    {
                        type: 'Line',
                        value: ' above',
                        loc: { start: { line: 1 }, end: { line: 1 } },
                    },
                    {
                        type: 'Line',
                        value: ' floating',
                        loc: { start: { line: 3 }, end: { line: 3 } },
                    },
                ],
                [{ type: 'VariableDeclaration', loc: { start: { line: 2 }, end: { line: 2 } } }],
            ),
        ).toEqual([1]))

    it('should leave a directive alone however it is spaced', () =>
        expect(
            getStrayIndexes(
                [
                    {
                        type: 'Block',
                        value: 'eslint-disable x',
                        loc: { start: { line: 1 }, end: { line: 1 } },
                    },
                ],
                [{ type: 'VariableDeclaration', loc: { start: { line: 3 }, end: { line: 3 } } }],
            ),
        ).toEqual([]))
})

describe('getMemberStatementsOf', () => {
    it('should ask every declaration the file holds, the role aside', () =>
        expect(
            getMemberStatementsOf(
                [
                    { type: 'ImportDeclaration' },
                    { type: 'VariableDeclaration', declarations: [{ id: { name: 'useGet' } }] },
                    {
                        type: 'VariableDeclaration',
                        declarations: [{ id: { name: 'VisitQueries' } }],
                    },
                ],
                { type: 'VariableDeclaration', declarations: [{ id: { name: 'VisitQueries' } }] },
            ).map(({ declarations }) => declarations?.[0]?.id?.name),
        ).toEqual(['useGet']))

    it('should pass over a local type and a bare re-export', () =>
        expect(
            getMemberStatementsOf(
                [
                    { type: 'TSTypeAliasDeclaration', id: { type: 'Identifier', name: 'Props' } },
                    { type: 'ExportNamedDeclaration' },
                ],
                { type: 'VariableDeclaration', declarations: [{ id: { name: 'Blog' } }] },
            ),
        ).toEqual([]))

    it('should pass over a destructure, which names nothing of its own', () =>
        expect(
            getMemberStatementsOf([{ type: 'VariableDeclaration', declarations: [{ id: {} }] }], {
                type: 'VariableDeclaration',
                declarations: [{ id: { name: 'Blog' } }],
            }),
        ).toEqual([]))
})

describe('getCommentTargetsOf', () => {
    it('should ask once of the declaration that names the role', () =>
        expect(
            getCommentTargetsOf(
                [{ type: 'VariableDeclaration', declarations: [{ id: { name: 'Blog' } }] }],
                { type: 'VariableDeclaration', declarations: [{ id: { name: 'Blog' } }] },
                'role',
                'Blog',
            ).map(({ name }) => name),
        ).toEqual(['Blog']))

    it('should ask each declaration a members role holds', () =>
        expect(
            getCommentTargetsOf(
                [
                    { type: 'VariableDeclaration', declarations: [{ id: { name: 'useGet' } }] },
                    { type: 'VariableDeclaration', declarations: [{ id: { name: 'usePost' } }] },
                    {
                        type: 'VariableDeclaration',
                        declarations: [{ id: { name: 'VisitQueries' } }],
                    },
                ],
                { type: 'VariableDeclaration', declarations: [{ id: { name: 'VisitQueries' } }] },
                'members',
                'VisitQueries',
            ).map(({ name }) => name),
        ).toEqual(['useGet', 'usePost']))

    it('should fall back to the role where it holds nothing else', () =>
        expect(
            getCommentTargetsOf(
                [{ type: 'VariableDeclaration', declarations: [{ id: { name: 'BlogUtil' } }] }],
                { type: 'VariableDeclaration', declarations: [{ id: { name: 'BlogUtil' } }] },
                'members',
                'BlogUtil',
            ).map(({ name }) => name),
        ).toEqual(['BlogUtil']))
})

describe('getLeadingCommentOf', () => {
    it('should answer nothing for no comments', () => expect(getLeadingCommentOf([])).toBeNull())

    it('should answer the nearest comment', () =>
        expect(
            getLeadingCommentOf([
                { type: 'Line', value: ' far' },
                { type: 'Line', value: ' near' },
            ])?.value,
        ).toBe(' near'))

    it('should pass over a directive', () =>
        expect(getLeadingCommentOf([{ type: 'Block', value: ' eslint-disable x' }])).toBeNull())
})

describe('isRoleDeclaration', () => {
    it('should accept the variable that binds the role', () =>
        expect(
            isRoleDeclaration(
                { type: 'VariableDeclaration', declarations: [{ id: { name: 'Blog' } }] },
                'Blog',
            ),
        ).toBe(true))

    it('should accept a role behind an export', () =>
        expect(
            isRoleDeclaration(
                {
                    type: 'ExportNamedDeclaration',
                    declaration: {
                        type: 'VariableDeclaration',
                        declarations: [{ id: { name: 'Blog' } }],
                    },
                },
                'Blog',
            ),
        ).toBe(true))

    it('should refuse another name', () =>
        expect(
            isRoleDeclaration(
                { type: 'VariableDeclaration', declarations: [{ id: { name: 'wrap' } }] },
                'Blog',
            ),
        ).toBe(false))
})

describe('getRoleStatementOf', () => {
    it('should answer the statement that names the role', () =>
        expect(
            getRoleStatementOf(
                [
                    { type: 'ImportDeclaration' },
                    { type: 'VariableDeclaration', declarations: [{ id: { name: 'Blog' } }] },
                ],
                'Blog',
            )?.type,
        ).toBe('VariableDeclaration'))

    it('should answer nothing where the role is undeclared', () =>
        expect(getRoleStatementOf([{ type: 'ImportDeclaration' }], 'Blog')).toBeNull())
})

describe('getTagNamesOf', () =>
    it('should answer the tags a jsdoc carries', () =>
        expect(
            getTagNamesOf({ type: 'Block', value: '* Builds. @param a - x. @returns y. ' }),
        ).toEqual(['param', 'returns'])))

describe('getParamTagsOf', () =>
    it('should answer the names the param tags carry', () =>
        expect(
            getParamTagsOf({
                type: 'Block',
                value: '* @param name - it. @param path - the path. ',
            }),
        ).toEqual(['name', 'path'])))

describe('getFunctionOf', () => {
    it('should answer the arrow a statement binds', () =>
        expect(
            getFunctionOf({
                type: 'VariableDeclaration',
                declarations: [{ id: { name: 'wrap' }, init: { type: 'ArrowFunctionExpression' } }],
            })?.type,
        ).toBe('ArrowFunctionExpression'))

    it('should answer nothing for a value', () =>
        expect(
            getFunctionOf({
                type: 'VariableDeclaration',
                declarations: [{ id: { name: 'wrap' }, init: { type: 'ObjectExpression' } }],
            }),
        ).toBeNull())
})

describe('getTagsOfRole', () => {
    it('should ask a component for its props and one example', () =>
        expect(
            getTagsOfRole('primary', {
                says: '',
                optional: false,
                kind: 'jsdoc',
                placement: 'role',
            }),
        ).toEqual(['param', 'example']))

    it('should ask a context for its default', () =>
        expect(
            getTagsOfRole('context', {
                says: '',
                optional: false,
                kind: 'jsdoc',
                placement: 'role',
            }),
        ).toEqual(['default']))

    it('should ask nothing of a simple role', () =>
        expect(
            getTagsOfRole('options', {
                says: '',
                optional: true,
                kind: 'simple',
                placement: 'role',
            }),
        ).toEqual([]))
})

describe('isWithin', () => {
    it('should answer true for a line inside the statement', () =>
        expect(
            isWithin(
                { type: 'FunctionDeclaration', loc: { start: { line: 2 }, end: { line: 5 } } },
                3,
            ),
        ).toBe(true))

    it('should answer false for a line outside it', () =>
        expect(
            isWithin(
                { type: 'FunctionDeclaration', loc: { start: { line: 2 }, end: { line: 5 } } },
                6,
            ),
        ).toBe(false))
})

describe('the role table', () => {
    it.each(Object.keys(RoleExportTokenMap))('should decide the comment for %s', (role) =>
        expect(RoleComments[role]).toBeDefined(),
    )

    it.each(Object.keys(RoleComments))('should name only a role that exists: %s', (role) =>
        expect(
            Object.keys(RoleExportTokenMap).includes(role) ||
                ExtraCommentRoles.some((extra) => extra === role),
        ).toBe(true),
    )
})
