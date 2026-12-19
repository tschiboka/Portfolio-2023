import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import js from '@eslint/js'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { scopes, settings, standards } from './rules/dist/standards.config.js'

/** Repo root. `import.meta.dirname` needs Node 20.11+, which the editor's server may not be. */
const rootDir = dirname(fileURLToPath(import.meta.url))

/**
 * One config block per scoped rule, so `scope` in the registrar binds the rule to its files.
 * `standards` is declared here as well as below: a plugin is only in scope for the files its
 * own config object matches, and these scopes are wider than `**\/*.{ts,tsx}`.
 */
const scopedRules = Object.entries(scopes).map(([ruleId, scope]) => ({
    files: scope.include,
    ignores: scope.exclude,
    plugins: { standards },
    rules: { [ruleId]: settings[ruleId] },
}))

/** Files the style processor owns; every JS/TS config below leaves them alone. */
const styleFiles = ['**/*.{css,scss}']

export default tseslint.config(
    { ignores: ['public/**', '**/dist/**', '.github/**', '.opencode/**', 'api/**/generated/**'] },
    { ...js.configs.recommended, ignores: styleFiles },
    {
        languageOptions: { parserOptions: { tsconfigRootDir: rootDir } },
        ignores: styleFiles,
    },
    ...tseslint.configs.recommended.map((config) => ({ ...config, ignores: styleFiles })),
    ...tseslint.configs.recommendedTypeChecked.map((config) => ({
        ...config,
        files: ['**/*.{ts,tsx}'],
        ignores: ['scripts/**', 'vite.config.ts'],
    })),
    {
        files: ['**/*.{ts,tsx}'],
        ignores: ['scripts/**', 'vite.config.ts'],
        languageOptions: {
            parserOptions: { projectService: true },
        },
        plugins: {
            react,
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
            standards,
        },
        rules: {
            ...reactHooks.configs.recommended.rules,
            'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
            'react/jsx-newline': ['error', { prevent: true }],
            'react/jsx-curly-brace-presence': ['error', { props: 'never', children: 'ignore' }],
            'padding-line-between-statements': [
                'error',
                { blankLine: 'always', prev: 'import', next: '*' },
                { blankLine: 'always', prev: '*', next: 'export' },
                { blankLine: 'never', prev: 'import', next: 'import' },
                { blankLine: 'any', prev: 'export', next: 'export' },
            ],
            '@typescript-eslint/no-non-null-assertion': 'off',
            '@typescript-eslint/no-misused-promises': [
                'error',
                { checksVoidReturn: { attributes: false } },
            ],
            '@typescript-eslint/no-unused-vars': [
                'error',
                { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
            ],
        },
    },
    // Test accessors are PascalCase factories over the DOM, not React components.
    {
        files: ['common/ux/Test/**/*.tsx'],
        rules: { 'react-refresh/only-export-components': 'off' },
    },
    {
        files: ['**/*.{ts,tsx}'],
        rules: { curly: ['error', 'multi'] },
    },
    // A line opening with `(` or `[` continues the expression above it — the call it looks like it
    // follows never happened. This is the check that catches a missing semicolon in this style.
    {
        files: ['**/*.{ts,tsx,js,cjs,mjs}'],
        ignores: styleFiles,
        rules: { 'no-unexpected-multiline': 'error' },
    },
    {
        files: ['**/*.{ts,tsx}'],
        ignores: [
            '**/*.code.{ts,tsx}',
            '**/*.constants.ts',
            '**/*.mocks.ts',
            '**/*.spec.{ts,tsx}',
            '**/*.spec.utils.{ts,tsx}',
        ],
        rules: {
            '@typescript-eslint/no-magic-numbers': [
                'error',
                {
                    ignore: [-1, 0, 1, 2, 50, 100, 180, 360],
                    ignoreArrayIndexes: true,
                    ignoreEnums: true,
                    ignoreNumericLiteralTypes: true,
                    ignoreReadonlyClassProperties: true,
                },
            ],
        },
    },
    {
        files: ['**/*.{ts,tsx}'],
        ignores: ['**/*.code.{ts,tsx}'],
        rules: { 'arrow-body-style': ['error', 'as-needed'] },
    },
    {
        files: ['**/*.{js,cjs,mjs}', 'vite.config.ts', 'scripts/**/*.js'],
        languageOptions: {
            globals: { console: 'readonly', process: 'readonly' },
            parserOptions: { projectService: false, project: false },
        },
        rules: { '@typescript-eslint/no-var-requires': 'off' },
    },
    ...scopedRules,
    {
        files: ['**/*.{css,scss}'],
        ignores: [
            'public/**',
            'common/ux/index.css',
            'common/ux/tokens.generated.css',
            'src/shared/styles/**',
        ],
        plugins: { standards },
        processor: 'standards/style',
        rules: {
            'standards/no-raw-zindex': settings['standards/no-raw-zindex'],
            'standards/no-raw-color': settings['standards/no-raw-color'],
        },
    },
    {
        files: ['src/projects/WordDuelArena/**/*.{css,scss}'],
        rules: { 'standards/no-raw-color': 'off' },
    },
)
