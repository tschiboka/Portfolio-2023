import fs from 'fs/promises'
import path from 'path'
import type { Dictionary, Nullable } from '@common-utils'
import type { WordResources } from './Word.types'

export const WordRepository = {
    Resources: null as Nullable<WordResources>,
    Load: async (): Promise<WordResources> => {
        if (WordRepository.Resources) return WordRepository.Resources

        const basePath = path.join(__dirname, '../../resources')
        const fileNames = ['wordList.json', 'anagramMap.json', 'frequency.json']
        const filePaths = fileNames.map((fileName) => path.join(basePath, fileName))
        const promiseFns = filePaths.map((filePath) => fs.readFile(filePath, 'utf-8'))
        const [wordListRaw, anagramMapRaw, frequenciesRaw] = await Promise.all(promiseFns)

        WordRepository.Resources = {
            wordList: JSON.parse(wordListRaw) as string[],
            anagramMap: JSON.parse(anagramMapRaw) as Dictionary<string[]>,
            frequency: JSON.parse(frequenciesRaw) as Dictionary<number>,
        }

        return WordRepository.Resources
    },
    Get: (): Nullable<WordResources> => WordRepository.Resources,
}
