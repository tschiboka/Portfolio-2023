import helmet from 'helmet'
import compression from 'compression'
import { Application } from 'express'
import { Server, ApiMessage, DateTime, isInstanceOf } from '@common-utils'
import { LogModel } from './Log'
import type { Request, Response, NextFunction } from 'express'

/** Express middlewares for the application. */
export const AppMiddleware = {
    /** Central error middleware - logs the error, then emits its Server.ApiError status/message, else 500. */
    error: async (err: Error, req: Request, res: Response, _next: NextFunction) => {
        const { message, name, stack } = err
        const timestamp = DateTime.Format.to('DisplayTimeStamp', new Date()) ?? ''
        const log = new LogModel({ timestamp, name, message, stack })

        try {
            await log.save()
        } catch (logError) {
            console.error(logError)
        }

        console.error(err)

        if (isInstanceOf(err, Server.ApiError))
            return res.status(err.status).send({ ...err.context, message: err.message })
        res.status(Server.HttpStatus.INTERNAL_SERVER_ERROR).send({
            message: ApiMessage.internalServerError(),
        })
    },
    /** Production hardening (helmet) and response compression. */
    prod: (app: Application) => {
        app.use(helmet())
        app.use(compression())
    },
}
