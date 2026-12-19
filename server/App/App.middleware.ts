import * as OpenApiValidator from 'express-openapi-validator'
import compression from 'compression'
import helmet from 'helmet'
import { Application } from 'express'
import { Server, ApiMessage, DateTime, isInstanceOf } from '@common-utils'
import { AppUtils } from './App.utils'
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

        if (AppUtils.isValidationError(err))
            return res.status(err.status).send({
                ...(err.status === Server.HttpStatus.BAD_REQUEST
                    ? { title: ApiMessage.invalidRequest() }
                    : {}),
                message: err.message,
                data: { errors: err.errors },
            })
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
    /** Validates requests against the app contract everywhere, responses outside production. */
    contract: (app: Application) => {
        const apiSpec = AppUtils.getApiSpec()
        if (!apiSpec) throw new Error('api/app/openapi.yaml not found')

        app.use(
            OpenApiValidator.middleware({
                apiSpec,
                validateApiSpec: false,
                validateRequests: true,
                validateResponses: process.env.NODE_ENV !== 'production',
                validateSecurity: false,
            }),
        )
    },
}
