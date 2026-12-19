import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { EquipmentOptions } from './Equipment.options'
import type { GetGymEquipmentOptionsRequest, GetGymEquipmentOptionsResponse } from '@api/projects'

export const EquipmentRouter = Router().get<
    GetGymEquipmentOptionsRequest,
    GetGymEquipmentOptionsResponse
>('/', (_, res) => Server.ApiResponder.ok(res, { equipment: [...EquipmentOptions] }))
