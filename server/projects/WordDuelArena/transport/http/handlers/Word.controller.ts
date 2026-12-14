import { TypedRequest } from '@common-types'
import { Server } from '@common-utils'
import { WordRepository } from '../../../infrastructure'
import type { GetAnagramMapRes, GetFrequenciesRes, GetWordListRes } from '../../../infrastructure'

// The word boundary: what the loaded resources hold, read only.
export const WordController = {
    // Every word a round may draw from.
    GetWordList: (_req: TypedRequest, res: GetWordListRes) => {
        const resources = WordRepository.Get()
        if (!resources) throw Server.ApiResponder.unavailable('wordList')
        const { wordList } = resources

        return Server.ApiResponder.ok(res, { wordList })
    },
    // Each word's anagrams, keyed by word.
    GetAnagramMap: (_req: TypedRequest, res: GetAnagramMapRes) => {
        const resources = WordRepository.Get()
        if (!resources) throw Server.ApiResponder.unavailable('anagramMap')
        const { anagramMap } = resources

        return Server.ApiResponder.ok(res, anagramMap)
    },
    // Each word's frequency, keyed by word.
    GetFrequencies: (_req: TypedRequest, res: GetFrequenciesRes) => {
        const resources = WordRepository.Get()
        if (!resources) throw Server.ApiResponder.unavailable('frequency')
        const { frequency } = resources

        return Server.ApiResponder.ok(res, frequency)
    },
}
