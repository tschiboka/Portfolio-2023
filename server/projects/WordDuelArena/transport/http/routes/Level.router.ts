import { Router } from '@common-utils/Server/Router'
import { LevelController } from '../handlers'
import { AuthMiddleware } from '../../../../../App/Auth'
import type {
    GetWdaLevelRequest,
    GetWdaLevelResponse,
    GetWdaLevelsRequest,
    GetWdaLevelsResponse,
    PostWdaLevelRequest,
    PostWdaLevelResponse,
} from '@api/projects'

export const LevelRouter = Router()
    .get<GetWdaLevelsRequest, GetWdaLevelsResponse>('/name', LevelController.ListLevels)
    .get<GetWdaLevelRequest, GetWdaLevelResponse>('/name/:name', LevelController.GetLevel)
    .post<PostWdaLevelRequest, PostWdaLevelResponse>(
        '/',
        AuthMiddleware.authenticate,
        LevelController.UpsertLevel,
    )
