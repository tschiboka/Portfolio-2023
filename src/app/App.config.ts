import { Activities, Admin, Categories, EmailVerification } from '@app'
import { Paths } from '@common-utils'
import { Login } from './Login'
import { Home } from './Home'
import { Register } from './Register'
import { Stats } from './Stats'
import { AddRecords } from './Record/components/AddRecords'
import { Record } from './Record'
import { UpdateRecords } from './Record/components'
import { Remote } from './Remote'
import { Tasks } from './Tasks'
import { Events } from './Events'
import { User } from './User'
import { Logout } from './Logout'
import {
    UxStories,
    AccessGuards,
    Buttons,
    CodeBlocks,
    Figures,
    Forms,
    Layouts,
    Links,
    LoadingIndicators,
    Pills,
    Regions,
    Tables,
    Overlays,
    TestAccessor,
    Toasts,
    Toggles,
    Typography,
} from './UxStories'
import type { Dictionary } from '@common-utils'
import type { AppRouteConfig } from './App.types'

export const AppConfig: Dictionary<AppRouteConfig> = {
    Login: {
        path: Paths.Client.App.Login,
        Component: Login,
        props: { path: Paths.Client.App.Login, pageName: 'login' },
    },
    Register: {
        path: Paths.Client.App.Register,
        Component: Register,
        props: { path: Paths.Client.App.Register, pageName: 'register' },
    },
    Home: {
        path: Paths.Client.App.Home,
        Component: Home,
        props: { path: Paths.Client.App.Home },
    },
    EmailVerification: {
        path: `${Paths.Client.App.EmailVerification}/:verificationToken`,
        Component: EmailVerification,
        props: { path: Paths.Client.App.EmailVerification },
    },
    Stats: {
        path: Paths.Client.App.Stats,
        Component: Stats,
        props: { path: Paths.Client.App.Stats },
    },
    ViewRecord: {
        path: Paths.Client.App.ViewRecord,
        Component: Record,
        props: { path: Paths.Client.App.ViewRecord },
    },
    AddRecords: {
        path: Paths.Client.App.AddRecords,
        Component: AddRecords,
        props: { path: Paths.Client.App.AddRecords },
    },
    UpdateRecords: {
        path: Paths.Client.App.UpdateRecords,
        Component: UpdateRecords,
        props: { path: Paths.Client.App.UpdateRecords },
    },
    Remote: {
        path: Paths.Client.App.Remote,
        Component: Remote,
        props: { path: Paths.Client.App.Remote },
    },
    Tasks: {
        path: Paths.Client.App.Tasks,
        Component: Tasks,
        props: { path: Paths.Client.App.Tasks },
    },
    Activities: {
        path: Paths.Client.App.Activities,
        Component: Activities,
        props: { path: Paths.Client.App.Activities },
    },
    Events: {
        path: Paths.Client.App.Events,
        Component: Events,
        props: { path: Paths.Client.App.Events },
    },
    Categories: {
        path: Paths.Client.App.Categories,
        Component: Categories,
        props: { path: Paths.Client.App.Categories },
    },
    User: {
        path: Paths.Client.App.User,
        Component: User,
        props: { path: Paths.Client.App.User },
    },
    Admin: {
        path: Paths.Client.App.Admin,
        Component: Admin,
        props: { path: Paths.Client.App.Admin },
    },
    Logout: {
        path: Paths.Client.App.Logout,
        Component: Logout,
    },
    UxStories: {
        path: Paths.Client.App.UxStories.Root,
        Component: UxStories,
        props: { path: Paths.Client.App.UxStories.Root },
    },
    AccessGuards: {
        path: Paths.Client.App.UxStories.AccessGuards,
        Component: AccessGuards,
        props: { path: Paths.Client.App.UxStories.AccessGuards },
    },
    Buttons: {
        path: Paths.Client.App.UxStories.Buttons,
        Component: Buttons,
        props: { path: Paths.Client.App.UxStories.Buttons },
    },
    CodeBlocks: {
        path: Paths.Client.App.UxStories.CodeBlocks,
        Component: CodeBlocks,
        props: { path: Paths.Client.App.UxStories.CodeBlocks },
    },
    Figures: {
        path: Paths.Client.App.UxStories.Figures,
        Component: Figures,
        props: { path: Paths.Client.App.UxStories.Figures },
    },
    Forms: {
        path: Paths.Client.App.UxStories.Forms,
        Component: Forms,
        props: { path: Paths.Client.App.UxStories.Forms },
    },
    Layouts: {
        path: Paths.Client.App.UxStories.Layouts,
        Component: Layouts,
        props: { path: Paths.Client.App.UxStories.Layouts },
    },
    Links: {
        path: Paths.Client.App.UxStories.Links,
        Component: Links,
        props: { path: Paths.Client.App.UxStories.Links },
    },
    LoadingIndicators: {
        path: Paths.Client.App.UxStories.LoadingIndicators,
        Component: LoadingIndicators,
        props: { path: Paths.Client.App.UxStories.LoadingIndicators },
    },
    Overlays: {
        path: Paths.Client.App.UxStories.Overlays,
        Component: Overlays,
        props: { path: Paths.Client.App.UxStories.Overlays },
    },
    Pills: {
        path: Paths.Client.App.UxStories.Pills,
        Component: Pills,
        props: { path: Paths.Client.App.UxStories.Pills },
    },
    Regions: {
        path: Paths.Client.App.UxStories.Regions,
        Component: Regions,
        props: { path: Paths.Client.App.UxStories.Regions },
    },
    Tables: {
        path: Paths.Client.App.UxStories.Tables,
        Component: Tables,
        props: { path: Paths.Client.App.UxStories.Tables },
    },
    TestAccessor: {
        path: Paths.Client.App.UxStories.TestAccessor,
        Component: TestAccessor,
        props: { path: Paths.Client.App.UxStories.TestAccessor },
    },
    Toasts: {
        path: Paths.Client.App.UxStories.Toasts,
        Component: Toasts,
        props: { path: Paths.Client.App.UxStories.Toasts },
    },
    Toggles: {
        path: Paths.Client.App.UxStories.Toggles,
        Component: Toggles,
        props: { path: Paths.Client.App.UxStories.Toggles },
    },
    Typography: {
        path: Paths.Client.App.UxStories.Typography,
        Component: Typography,
        props: { path: Paths.Client.App.UxStories.Typography },
    },
}
