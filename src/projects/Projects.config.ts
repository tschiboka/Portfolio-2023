import { lazy } from 'react'
import { Paths } from '@common-utils'
import { Xmas } from './Xmas'
import { WordDuelArena } from './WordDuelArena'
import { Session } from './WordDuelArena/Session'
import { Typist } from './Typist'
import { Gym } from './Gym'
import type { Dictionary } from '@common-utils'
import type { ProjectRouteConfig } from './Projects.types'

const LevelCreator = lazy(() =>
    import('./WordDuelArena/LevelCreator/LevelCreator').then((module) => ({
        default: module.LevelCreator,
    })),
)

export const ProjectsConfig: Dictionary<ProjectRouteConfig> = {
    Xmas2025: {
        path: Paths.Client.Projects.Xmas,
        Component: Xmas,
    },
    Typist: {
        path: Paths.Client.Projects.Typist,
        Component: Typist,
        props: { pageName: 'typist', path: Paths.Client.Projects.Typist },
    },
    WordDuelArena: {
        path: Paths.Client.Projects.WordDuelArena,
        Component: WordDuelArena,
    },
    Session: {
        path: Paths.Client.Projects.Session,
        Component: Session,
    },
    LevelCreator: {
        path: Paths.Client.Projects.LevelCreator,
        Component: LevelCreator,
        fallback: true,
    },
    Gym: {
        path: Paths.Client.Projects.Gym,
        Component: Gym,
        props: { path: Paths.Client.Projects.Gym },
    },
}
