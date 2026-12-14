import { Description } from './VerbFirstName.constants.js'
import { Rules } from './VerbFirstName.rules.js'
import type { RuleRegistrar } from '../types.js'

export const registrar: RuleRegistrar = {
    id: 'verb-first-name',
    description: Description,
    scope: {
        include: [
            'src/**/*.{ts,tsx}',
            'common/**/*.{ts,tsx}',
            'server/**/*.{ts,tsx}',
            'rules/**/*.{ts,tsx}',
        ],
        exclude: ['**/*.code.{ts,tsx}', '**/*.demos.{ts,tsx}'],
    },
    enabled: true,
    severity: 'error',
    rules: [
        {
            requires: { linter: 'eslint', min: '9.0.0' },
            rule: Rules.Eslint.VerbFirstName9,
        },
    ],
}
