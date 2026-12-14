import { Application } from 'express'
import { ServiceHealthRouter } from './ServiceHealth'
import { SandboxRouter } from './Sandbox'
import { SettingsRouter } from './Settings'
import { UsersRouter } from './Users'
import { CategoryRouter } from './Category'
import { MessageRouter } from './Message'
import { VisitRouter } from './Visit'
import { LikeRouter } from './Like'
import { LogRouter } from './Log'
import { ActivityRouter } from './Activity'
import { BreakdownRouter } from './Breakdown'
import { ScheduleRouter } from './Schedule'

/** The app's mounts: one path per feature router, in the order the server answers them. */
export const AppRoutes = {
    register: (app: Application) => {
        // Profile website routes
        app.use('/', ServiceHealthRouter)
        app.use('/api/message', MessageRouter)
        app.use('/api/visit', VisitRouter)
        app.use('/api/like', LikeRouter)
        app.use('/api/schedule', ScheduleRouter)
        app.use('/api/breakdowns', BreakdownRouter)
        app.use('/api/activity', ActivityRouter)

        // App routes
        app.use('/api/settings', SettingsRouter)
        app.use('/api/user', UsersRouter)
        app.use('/api/log', LogRouter)
        app.use('/api/categories', CategoryRouter)
        // Test-only: deliberate faults, so the client's failure handling can be shown working.
        app.use('/api/sandbox', SandboxRouter)
    },
}
