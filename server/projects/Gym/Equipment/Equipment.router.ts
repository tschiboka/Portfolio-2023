import express from 'express'
import { Server } from '@common-utils'
import { EquipmentOptions } from './Equipment.options'
import type { GetEquipmentOptionsRes, GetEquipmentReq } from './Equipment.types'

export const EquipmentRouter = express
    .Router()
    .get('/', (_: GetEquipmentReq, res: GetEquipmentOptionsRes) =>
        Server.ApiResponder.ok(res, { equipment: [...EquipmentOptions] }),
    )
