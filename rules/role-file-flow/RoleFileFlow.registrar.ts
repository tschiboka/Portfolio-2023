import { Description } from './RoleFileFlow.constants.js'
import { Rules } from './RoleFileFlow.rules.js'
import type { RuleRegistrar } from '../types.js'

export const registrar: RuleRegistrar = {
    id: 'role-file-flow',
    description: Description,
    scope: {
        include: [
            'src/**/*.{ts,tsx}',
            'common/**/*.{ts,tsx}',
            'server/**/*.{ts,tsx}',
            'rules/**/*.{ts,tsx}',
        ],
        exclude: ['**/*.d.ts', '**/*.code.*', 'rules/dist/**'],
    },
    enabled: true,
    severity: 'error',
    rules: [
        {
            requires: { linter: 'eslint', min: '9.0.0' },
            rule: Rules.Eslint.RoleFileFlow9,
        },
    ],
}
