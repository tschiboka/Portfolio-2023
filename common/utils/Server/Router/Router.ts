import express from 'express'
import type { TypedRouter } from './Router.types'

/** An express router whose handlers are typed by the contract's Request/Response pair. */
export const Router = () => express.Router() as unknown as TypedRouter
