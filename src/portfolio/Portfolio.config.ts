import { Paths } from '@common-utils'
import { Home } from './Home'
import { About } from './About'
import { Projects } from './Projects'
import { Blog } from './Blog'
import { Contact } from './Contact'
import { PrivacyPolicy } from './PrivacyPolicy'
import {
    CyclicEmailScheduling,
    DailyAnalyticsEmail,
    GitCheatsheet,
    GreenRooftop,
    HookPattern,
    JsDateValidation,
    JsSorting,
    Maybe,
    ReactAnatomy,
    RiffMaster,
    SoundsWithHowler,
    StoppingTestEntropy,
    ZIndexLayers,
} from './Article'
import { Clock } from './Clock'
import type { Dictionary } from '@common-utils'
import type { PortfolioRouteConfig } from './Portfolio.types'

// Every portfolio route: its path, the component it renders, and the props it takes.
export const PortfolioConfig: Dictionary<PortfolioRouteConfig> = {
    Home: {
        path: Paths.Client.Portfolio.Home,
        Component: Home,
        props: { pageName: 'Home', path: Paths.Client.Portfolio.Home },
    },
    About: {
        path: Paths.Client.Portfolio.About,
        Component: About,
        props: { pageName: 'About', path: Paths.Client.Portfolio.About },
    },
    Projects: {
        path: Paths.Client.Portfolio.Projects,
        Component: Projects,
        props: { pageName: 'Projects', path: Paths.Client.Portfolio.Projects },
    },
    Blog: {
        path: Paths.Client.Portfolio.Blog,
        Component: Blog,
        props: { pageName: 'Blog', path: Paths.Client.Portfolio.Blog },
    },
    Contact: {
        path: Paths.Client.Portfolio.Contact,
        Component: Contact,
        props: { pageName: 'Contact', path: Paths.Client.Portfolio.Contact },
    },
    PrivacyPolicy: {
        path: Paths.Client.Portfolio.PrivacyPolicy,
        Component: PrivacyPolicy,
        props: { pageName: 'privacy-policy', path: Paths.Client.Portfolio.PrivacyPolicy },
    },
    RiffMaster: {
        path: Paths.Client.Portfolio.Article.RiffMaster,
        Component: RiffMaster,
        props: { pageName: 'riffmaster', path: Paths.Client.Portfolio.Article.RiffMaster },
    },
    SoundsWithHowler: {
        path: Paths.Client.Portfolio.Article.SoundsWithHowler,
        Component: SoundsWithHowler,
        props: {
            pageName: 'sounds-with-howler',
            path: Paths.Client.Portfolio.Article.SoundsWithHowler,
        },
    },
    JsDateValidation: {
        path: Paths.Client.Portfolio.Article.JsDateValidation,
        Component: JsDateValidation,
        props: {
            pageName: 'js-date-validation',
            path: Paths.Client.Portfolio.Article.JsDateValidation,
        },
    },
    JsSorting: {
        path: Paths.Client.Portfolio.Article.JsSorting,
        Component: JsSorting,
        props: { pageName: 'js-sorting', path: Paths.Client.Portfolio.Article.JsSorting },
    },
    GreenRooftop: {
        path: Paths.Client.Portfolio.Article.GreenRooftop,
        Component: GreenRooftop,
        props: { pageName: 'green-rooftop', path: Paths.Client.Portfolio.Article.GreenRooftop },
    },
    CyclicEmailScheduling: {
        path: Paths.Client.Portfolio.Article.CyclicEmailScheduling,
        Component: CyclicEmailScheduling,
        props: {
            pageName: 'cyclic-email-scheduling',
            path: Paths.Client.Portfolio.Article.CyclicEmailScheduling,
        },
    },
    ReactAnatomy: {
        path: Paths.Client.Portfolio.Article.ReactAnatomy,
        Component: ReactAnatomy,
        props: {
            pageName: 'brief-react-anatomy',
            path: Paths.Client.Portfolio.Article.ReactAnatomy,
        },
    },
    GitCheatsheet: {
        path: Paths.Client.Portfolio.Article.GitCheatsheet,
        Component: GitCheatsheet,
        props: { pageName: 'git-cheatsheet', path: Paths.Client.Portfolio.Article.GitCheatsheet },
    },
    Maybe: {
        path: Paths.Client.Portfolio.Article.Maybe,
        Component: Maybe,
        props: { pageName: 'maybe', path: Paths.Client.Portfolio.Article.Maybe },
    },
    HookPattern: {
        path: Paths.Client.Portfolio.Article.HookPattern,
        Component: HookPattern,
        props: { pageName: 'hook-pattern', path: Paths.Client.Portfolio.Article.HookPattern },
    },
    StoppingTestEntropy: {
        path: Paths.Client.Portfolio.Article.StoppingTestEntropy,
        Component: StoppingTestEntropy,
        props: {
            pageName: 'stopping-test-entropy',
            path: Paths.Client.Portfolio.Article.StoppingTestEntropy,
        },
    },
    DailyAnalyticsEmail: {
        path: Paths.Client.Portfolio.Article.DailyAnalyticsEmail,
        Component: DailyAnalyticsEmail,
        props: {
            pageName: 'daily-analytics-email',
            path: Paths.Client.Portfolio.Article.DailyAnalyticsEmail,
        },
    },
    ZIndexLayers: {
        path: Paths.Client.Portfolio.Article.ZIndexLayers,
        Component: ZIndexLayers,
        props: { pageName: 'z-index-layers', path: Paths.Client.Portfolio.Article.ZIndexLayers },
    },
    Clock: {
        path: Paths.Client.Portfolio.Clock,
        Component: Clock,
    },
}
