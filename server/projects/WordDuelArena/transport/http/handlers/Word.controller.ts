import { Server } from '@common-utils'
import { WordRepository } from '../../../infrastructure'
import type {
    GetWdaAnagramMapRequest,
    GetWdaAnagramMapResponse,
    GetWdaFrequenciesRequest,
    GetWdaFrequenciesResponse,
    GetWdaWordListRequest,
    GetWdaWordListResponse,
} from '@api/projects'
import type { TypedRequest, TypedResponse } from '@common-utils/Server/Router'

// The word boundary: what the loaded resources hold, read only.
export const WordController = {
    // Every word a round may draw from.
    GetWordList: (
        _req: TypedRequest<GetWdaWordListRequest>,
        res: TypedResponse<GetWdaWordListResponse>,
    ) => {
        const resources = WordRepository.Get()
        if (!resources) throw Server.ApiResponder.unavailable('wordList')
        const { wordList } = resources

        return Server.ApiResponder.ok(res, { wordList })
    },
    // Each word's anagrams, keyed by word.
    GetAnagramMap: (
        _req: TypedRequest<GetWdaAnagramMapRequest>,
        res: TypedResponse<GetWdaAnagramMapResponse>,
    ) => {
        const resources = WordRepository.Get()
        if (!resources) throw Server.ApiResponder.unavailable('anagramMap')
        const { anagramMap } = resources

        return Server.ApiResponder.ok(res, anagramMap)
    },
    // Each word's frequency, keyed by word.
    GetFrequencies: (
        _req: TypedRequest<GetWdaFrequenciesRequest>,
        res: TypedResponse<GetWdaFrequenciesResponse>,
    ) => {
        const resources = WordRepository.Get()
        if (!resources) throw Server.ApiResponder.unavailable('frequency')
        const { frequency } = resources

        return Server.ApiResponder.ok(res, frequency)
    },
}
