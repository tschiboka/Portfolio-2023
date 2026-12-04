import type { ElementType, ReactElement } from 'react'
import type { Dictionary } from '@common-utils'

export type AppRoute = {
    path: string
    element: ReactElement
}

export type AppRouteConfig = {
    path: string
    Component: ElementType
    props?: Dictionary
}
