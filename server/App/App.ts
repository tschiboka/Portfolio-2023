/* eslint-disable standards/matching-spec -- TODO [0013] check the convention */
import cors from 'cors'
import mongoose from 'mongoose'
import Joi from 'joi'
import joiObjectId from 'joi-objectid'
import express, { Application } from 'express'
import { ApiMessage } from '@common-utils'
import { AppMiddleware } from './App.middleware'
import { AppConstants } from './App.constants'
import { SettingsService } from './Settings'
import type { AppCreateOptions } from './App.types'

/** Application composition root - builds the Express app and (optionally) boots it. */
export const App = {
    /** Boot-time setup steps, grouped under `App.Boot`. */
    Boot: {
        /** Connects to MongoDB; throws if `DB_STRING` is not set in the environment. */
        connectDb: async () => {
            const dbString = process.env.DB_STRING
            if (!dbString) throw new Error(ApiMessage.missingEnv('DB_STRING'))

            await mongoose.connect(dbString)
            console.log(ApiMessage.dbConnected())
        },
        /** Registers the `Joi.objectId()` extension once at bootstrap. */
        setupValidation: () => (Joi.objectId = joiObjectId(Joi)),
    },
    /** Builds and wires the Express application: middleware and routes. */
    create: ({ contract = true }: AppCreateOptions = {}): Application => {
        const app = express()
        app.use(express.json())
        app.use(express.json({ type: AppConstants.jsonContentTypes }))

        // Cross-Origin Shared Resources
        app.use(
            cors({
                methods: AppConstants.corsMethods,
                origin: AppConstants.allowAllOrigins ? '*' : AppConstants.allowedOrigins,
            }),
        )

        App.Boot.setupValidation()
        if (contract) AppMiddleware.contract(app)
        AppMiddleware.prod(app)

        return app
    },
    /** Boots the app: connects to the DB, then returns the built application. */
    start: async (): Promise<Application> => {
        const app = App.create()
        await App.Boot.connectDb()
        await SettingsService.getOrCreate()
        return app
    },
}
