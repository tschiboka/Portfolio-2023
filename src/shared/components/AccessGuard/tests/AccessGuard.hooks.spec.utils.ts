import { createElement } from 'react'
import { screen } from '@testing-library/react'
import { Paths } from '@common-utils'
import { SessionMocks, SettingsMocks } from '@common-mocks'
import { Test } from '@shared-components/Screen/tests'
import { AccessGuardHooks } from '../AccessGuard.hooks'
import type { Session } from '@shared-context/SessionContext/SessionContext.types'

const Flag = () => {
    const { features } = AccessGuardHooks.useAccess()

    return createElement('output', null, String(features.xmas2025))
}

/** A session whose settings carry `enabledFeatures` exactly as given — an array, a string, nothing. */
const buildSession = (enabledFeatures: unknown): Session =>
    SessionMocks.modify({
        settings: SettingsMocks.modify({ enabledFeatures: enabledFeatures as string[] }).build(),
    }).build()

/** Renders the hook behind `session` and reads the xmas flag it reports. */
const readXmasFlag = (session: Session) => {
    Test.Screen.Do.render({
        path: Paths.Client.Portfolio.Home,
        children: createElement(Flag),
        session: { session },
    })

    return screen.getByRole('status').textContent
}

export const AccessGuardHooksTestUtils = { buildSession, readXmasFlag }
