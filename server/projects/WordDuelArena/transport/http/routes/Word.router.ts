import { Router } from '@common-utils/Server/Router'
import { WordController } from '../handlers'
import { AuthMiddleware } from '../../../../../App/Auth'
import type {
    GetWdaAnagramMapRequest,
    GetWdaAnagramMapResponse,
    GetWdaFrequenciesRequest,
    GetWdaFrequenciesResponse,
    GetWdaWordListRequest,
    GetWdaWordListResponse,
} from '@api/projects'

export const WordRouter = Router()
    .get<GetWdaWordListRequest, GetWdaWordListResponse>(
        '/list',
        AuthMiddleware.authenticate,
        WordController.GetWordList,
    )
    .get<GetWdaAnagramMapRequest, GetWdaAnagramMapResponse>(
        '/anagrams',
        AuthMiddleware.authenticate,
        WordController.GetAnagramMap,
    )
    .get<GetWdaFrequenciesRequest, GetWdaFrequenciesResponse>(
        '/frequencies',
        AuthMiddleware.authenticate,
        WordController.GetFrequencies,
    )
