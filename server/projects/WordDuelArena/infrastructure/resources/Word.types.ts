import type { Dictionary } from '@common-utils'

/** The word data the feature loads once and serves from memory. */
export type WordResources = {
    wordList: string[]
    anagramMap: Dictionary<string[]>
    frequency: Dictionary<number>
}
