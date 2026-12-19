import { defineConfig } from '@hey-api/openapi-ts'

declare const process: { env: Record<string, string | undefined> }

const input = process.env.API_SPEC ?? 'api/projects/bundled.yaml'
const outputDir = process.env.API_OUTPUT_DIR ?? 'api/projects/generated'

export default defineConfig({
    input,
    output: {
        path: outputDir,
        postProcess: [
            {
                command: 'prettier',
                args: [
                    '--ignore-unknown',
                    '{{path}}',
                    '--write',
                    '--ignore-path',
                    './.prettierignore',
                    '--config',
                    './.prettierrc',
                ],
            },
        ],
    },
    plugins: [
        {
            name: '@hey-api/typescript',
            requests: {
                name: '{{name}}Request',
            },
        },
    ],
})
