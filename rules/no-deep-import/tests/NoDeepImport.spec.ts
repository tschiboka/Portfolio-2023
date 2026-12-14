import { NoDeepImportTestUtils } from './NoDeepImport.spec.utils'
import { Rules } from '../NoDeepImport.rules'
import { ruleTester } from '../../config'

const { buildCase, resolveInRepo, buildProblem } = NoDeepImportTestUtils

ruleTester.run('no-deep-import', Rules.Eslint.NoDeepImport9, {
    valid: [
        // A folder, reached through the barrel it declares.
        buildCase('src/app/Probe.ts'),
        {
            name: 'should not throw for a sibling module in the same folder',
            code: "import { UpdateRecords } from './UpdateRecords'",
            filename: resolveInRepo('src/app/Record/components/Probe.ts'),
        },
        {
            name: 'should not throw for a package import',
            code: "import { useState } from 'react'",
            filename: resolveInRepo('src/app/Probe.ts'),
        },
        {
            name: 'should not throw for a file in the same folder',
            code: "import { HomeHarness } from './Home.harness'",
            filename: resolveInRepo('src/app/Home/tests/Home.spec.ts'),
        },
        {
            name: 'should not throw for an aliased path, which names the barrel itself',
            code: "import { Home } from '@app'",
            filename: resolveInRepo('src/app/Probe.ts'),
        },
        {
            name: 'should not throw for a parent folder, named as `..`',
            code: "import { Admin } from '..'",
            filename: resolveInRepo('src/app/Home/Probe.ts'),
        },
        {
            name: 'should not throw for a folder under `tests`, which needs no barrel',
            code: "import { HomeHarness } from '../tests/Home.harness'",
            filename: resolveInRepo('src/app/Home/WebsiteStats/WebsiteStats.tsx'),
        },
        {
            name: 'should not throw when an ESM import already names the barrel',
            code: "import { Regexp } from '../Regexp/index.js'",
            filename: resolveInRepo('common/utils/Predicate/Probe.ts'),
        },
    ],
    invalid: [
        buildProblem('src/app/Probe.ts', "import { Home } from './Home/Home'", './Home'),
        buildProblem('src/app/Probe.ts', "export { Home } from './Home/Home'", './Home'),
        buildProblem('src/app/Probe.ts', "export * from './Home/Home'", './Home'),
        buildProblem(
            'src/app/Record/Probe.tsx',
            "import { UpdateRecords } from './components/UpdateRecords'",
            './components',
        ),
        buildProblem(
            'src/app/Home/tests/Probe.ts',
            "import { WebsiteStats } from '../WebsiteStats/WebsiteStats'",
            '../WebsiteStats',
        ),
        buildProblem(
            'common/utils/Predicate/Probe.ts',
            "import { Regexp } from '../Regexp/Regexp.js'",
            '../Regexp/index.js',
        ),
    ],
})
