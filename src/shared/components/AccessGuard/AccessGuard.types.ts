import { ReactNode } from 'react'
import type { Dictionary, Predicate, VoidFunction } from '@common-utils'

/** What a signed-in reader may do. */
export type Capability = 'admin'

/** The feature flags the front end knows by name. */
export type Feature = 'xmas2025'

export type AccessMap = {
    capabilities: Capability[]
    features: Dictionary<boolean>
}

export type AccessDeniedMode = 'hidden' | 'visible' | 'disabled' | 'soft-disabled' | 'tooltip'

export type GuardAction = {
    label: string
    onClick: VoidFunction
    disabled?: boolean
    variant?: 'primary' | 'secondary' | 'danger'
}

export type ModeConfig =
    | { mode: 'hidden' }
    | { mode: 'visible' }
    | { mode: 'disabled'; reason?: string }
    | {
          mode: 'soft-disabled'
          title?: string
          message?: string | ReactNode
          icon?: ReactNode
          popupMode?: 'primary' | 'warning' | 'danger' | 'info'
          popupSize?: 'sm' | 'md' | 'lg'
          actions?: GuardAction[]
      }
    | { mode: 'tooltip'; text: string }

export type GuardCondition =
    | { type: 'capability'; capabilities?: Capability[] }
    | { type: 'feature'; features?: string[] }
    | { type: 'custom'; predicate: Predicate<AccessMap> }

export type Guard =
    | { when: GuardCondition; unless?: never; then: ModeConfig }
    | { unless: GuardCondition; when?: never; then: ModeConfig }

export type AccessGuardProps = {
    children: ReactNode
    guards: Guard[]
}
