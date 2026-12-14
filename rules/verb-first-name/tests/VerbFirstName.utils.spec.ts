import { describe, expect, it } from 'vitest'
import {
    getFirstWord,
    getName,
    isPascalCase,
    isUnderPascalOwner,
    opensWithVerb,
    startsAFunction,
    toDeclaration,
} from '../VerbFirstName.utils'

describe('getFirstWord', () => {
    it.each([
        ['buildLoginPath', 'build'],
        ['getURL', 'get'],
        ['cronOrAdmin', 'cron'],
        ['sessionToken', 'session'],
        ['toUser', 'to'],
        ['get', 'get'],
    ])('should read %s as %s', (name, word) => expect(getFirstWord(name)).toBe(word))

    it('should return an empty string for an empty name', () => expect(getFirstWord('')).toBe(''))

    it('should lower-case a first word written in capitals', () =>
        expect(getFirstWord('IS')).toBe('i'))
})

describe('opensWithVerb', () => {
    it.each(['buildLoginPath', 'getURL', 'authenticate', 'authorise'])('should accept %s', (name) =>
        expect(opensWithVerb(name)).toBe(true),
    )

    it.each(['toUser', 'fromDay'])('should accept the conversion name %s', (name) =>
        expect(opensWithVerb(name)).toBe(true),
    )

    it.each(['startsAFunction', 'opensWithVerb', 'holdsColor', 'matchesText', 'visits'])(
        'should accept the plural %s',
        (name) => expect(opensWithVerb(name)).toBe(true),
    )

    it.each(['onSave', 'withScreenProviders'])('should accept the marker %s', (name) =>
        expect(opensWithVerb(name)).toBe(true),
    )

    it('should reject a plural whose stem is no verb', () =>
        expect(opensWithVerb('statesEqual')).toBe(false))

    it.each(['noop', 'schema', 'login', 'customRender', 'mutationFn'])(
        'should accept the exempt whole name %s',
        (name) => expect(opensWithVerb(name)).toBe(true),
    )

    it.each(['loginPath', 'schemaFactory', 'customRenderer'])(
        'should reject %s, which only shares an exempt opening',
        (name) => expect(opensWithVerb(name)).toBe(false),
    )

    it.each(['loginPath', 'getters', 'sessionToken', 'auth', 'admin'])('should reject %s', (name) =>
        expect(opensWithVerb(name)).toBe(false),
    )
})

describe('startsAFunction', () => {
    it('should accept an arrow initialiser', () =>
        expect(startsAFunction({ init: { type: 'ArrowFunctionExpression' } })).toBe(true))

    it('should accept a function expression initialiser', () =>
        expect(startsAFunction({ init: { type: 'FunctionExpression' } })).toBe(true))

    it('should reject an initialiser that is not a function', () =>
        expect(startsAFunction({ init: { type: 'CallExpression' } })).toBe(false))

    it('should refuse a declaration that carries no initialiser', () =>
        expect(startsAFunction({})).toBe(false))
})

describe('getName', () => {
    it('should read an identifier name', () =>
        expect(getName({ id: { type: 'Identifier', name: 'auth' } })).toBe('auth'))

    it('should refuse a destructuring pattern', () =>
        expect(getName({ id: { type: 'ObjectPattern' } })).toBeNull())

    it('should refuse a missing id', () => expect(getName({})).toBeNull())
})

describe('toDeclaration', () => {
    it('should read a keyed arrow as a declarator', () =>
        expect(
            toDeclaration({
                key: { type: 'Identifier', name: 'version' },
                value: { type: 'ArrowFunctionExpression' },
                kind: 'init',
            }),
        ).toEqual({
            id: { type: 'Identifier', name: 'version' },
            init: { type: 'ArrowFunctionExpression' },
        }))

    it('should refuse a getter, which names the property', () =>
        expect(
            toDeclaration({
                key: { type: 'Identifier', name: 'version' },
                value: { type: 'FunctionExpression' },
                kind: 'get',
            }).id,
        ).toBeUndefined())

    it('should refuse a computed key, which binds no name', () =>
        expect(
            toDeclaration({
                key: { type: 'Identifier', name: 'version' },
                value: { type: 'ArrowFunctionExpression' },
                computed: true,
                kind: 'init',
            }).id,
        ).toBeUndefined())
})

describe('isPascalCase', () => {
    it.each(['Get', 'Do', 'Api'])('should accept %s', (name) =>
        expect(isPascalCase(name)).toBe(true),
    )

    it.each(['get', 'do', 'api'])('should refuse %s', (name) =>
        expect(isPascalCase(name)).toBe(false),
    )
})

describe('isUnderPascalOwner', () => {
    it('should accept a node inside a PascalCase member', () =>
        expect(
            isUnderPascalOwner({
                type: 'Property',
                key: { type: 'Identifier', name: 'linksList' },
                parent: { type: 'MethodDefinition', key: { type: 'Identifier', name: 'Get' } },
            }),
        ).toBe(true))

    it('should accept a node inside a PascalCase declarator', () =>
        expect(
            isUnderPascalOwner({
                type: 'Property',
                key: { type: 'Identifier', name: 'ok' },
                parent: {
                    type: 'VariableDeclarator',
                    id: { type: 'Identifier', name: 'ApiMessage' },
                },
            }),
        ).toBe(true))

    it('should accept a method on a PascalCase class', () =>
        expect(
            isUnderPascalOwner({
                type: 'MethodDefinition',
                key: { type: 'Identifier', name: 'put' },
                parent: {
                    type: 'ClassDeclaration',
                    id: { type: 'Identifier', name: 'RequestBuilder' },
                },
            }),
        ).toBe(true))

    it('should refuse a node whose ancestors own no name', () =>
        expect(
            isUnderPascalOwner({
                type: 'Property',
                key: { type: 'Identifier', name: 'group' },
                parent: { type: 'ObjectExpression' },
            }),
        ).toBe(false))

    it('should refuse a node inside a lowercase member', () =>
        expect(
            isUnderPascalOwner({
                type: 'Property',
                key: { type: 'Identifier', name: 'version' },
                parent: { type: 'MethodDefinition', key: { type: 'Identifier', name: 'build' } },
            }),
        ).toBe(false))

    it('should refuse a computed member key, which names nothing', () =>
        expect(
            isUnderPascalOwner({
                type: 'Property',
                key: { type: 'Identifier', name: 'version' },
                parent: {
                    type: 'Property',
                    computed: true,
                    key: { type: 'Identifier', name: 'Get' },
                },
            }),
        ).toBe(false))
})
