import type { Buildable } from '@common-ux/Test/Server'
import type { SessionContextValues } from '@shared-context'

/** What `HomeHarness.Render` accepts; a sub-harness passes its own instance as the second argument. */
export type HomeRenderOptions = {
    handlers?: Buildable[]
    session?: Partial<SessionContextValues>
}
