import { NoAdHocFileSuffixConstants } from '../NoAdHocFileSuffix.constants'
import { ErrorMessage, Rules } from '../NoAdHocFileSuffix.rules'
import { ruleTester } from '../../config'

const { AllowedBareNames, AllowedParentFolders, AllowedRoles } = NoAdHocFileSuffixConstants

const rolesWithoutSpec = AllowedRoles.filter((role) => role !== 'spec')

const buildCase = (filename: string) => ({
    name: `should not throw for ${filename}`,
    code: '<></>',
    filename,
})

const getMessageFor = (suffix: string) => [ErrorMessage, `Got .${suffix}.`].join(' ')

const getMessageForName = (fileName: string) => [ErrorMessage, `Got ${fileName}.`].join(' ')

ruleTester.run('no-ad-hoc-file-suffix', Rules.Eslint.NoAdHocFileSuffix9, {
    valid: [
        ...AllowedBareNames.map((name) => buildCase(`/a/${name}.ts`)),
        buildCase('/a/Feature/Feature.tsx'),
        ...AllowedParentFolders.map((folder) => buildCase(`/a/Feature/${folder}/Thing.tsx`)),
        ...AllowedRoles.map((role) => buildCase(`a.${role}.ts`)),
        ...rolesWithoutSpec.map((role) => buildCase(`a.spec.${role}.ts`)),
        ...rolesWithoutSpec.map((role) => buildCase(`a.${role}.spec.ts`)),
        buildCase('a.queries.mocks.ts'),
        buildCase('a.renderers.spec.tsx'),
        buildCase('a.spec.renderers.tsx'),
        buildCase('a.spec.x.tsx'),
    ],
    invalid: [
        {
            name: 'should throw for a bare name that is not an entry point',
            code: '<></>',
            filename: '/a/Thing.ts',
            errors: [{ message: getMessageForName('Thing.ts') }],
        },
        {
            name: 'should throw for a bare name that is not its own folder',
            code: '<></>',
            filename: '/a/Feature/Other.tsx',
            errors: [{ message: getMessageForName('Other.tsx') }],
        },
        {
            name: 'should throw for a bare name beside a role file',
            code: '<></>',
            filename: '/a/Article/Sooner.tsx',
            errors: [{ message: getMessageForName('Sooner.tsx') }],
        },
        {
            name: 'should throw for an unknown role',
            code: '<></>',
            filename: 'a.x.tsx',
            errors: [{ message: getMessageFor('x.tsx') }],
        },
        {
            name: 'should throw for an unknown role before spec',
            code: '<></>',
            filename: 'a.x.spec.utils.tsx',
            errors: [{ message: getMessageFor('x.spec.utils.tsx') }],
        },
        {
            name: 'should throw for three roles without spec',
            code: '<></>',
            filename: 'a.utils.mocks.types.tsx',
            errors: [{ message: getMessageFor('utils.mocks.types.tsx') }],
        },
        {
            name: 'should throw for two roles that are not a spec composite',
            code: '<></>',
            filename: 'a.x.types.tsx',
            errors: [{ message: getMessageFor('x.types.tsx') }],
        },
        {
            name: 'should throw for an unknown role after a spec composite',
            code: '<></>',
            filename: 'a.spec.utils.x.tsx',
            errors: [{ message: getMessageFor('spec.utils.x.tsx') }],
        },
        {
            name: 'should throw for a test suffix',
            code: '<></>',
            filename: '/a/Thing.test.ts',
            errors: [{ message: getMessageFor('test.ts') }],
        },
        {
            name: 'should throw for a test suffix on a component',
            code: '<></>',
            filename: '/a/Thing.test.tsx',
            errors: [{ message: getMessageFor('test.tsx') }],
        },
    ],
})
