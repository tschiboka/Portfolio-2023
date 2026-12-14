import { CacheKeyBuilder } from './CacheKeyBuilder'

/**
 * Every key the queries are filed under, one getter per feature, so a key is written once and
 * read wherever it is needed.
 *
 * @example
 * QueryKey.Categories.feature('list').build()
 */
export const QueryKey = {
    get Likes() {
        return new CacheKeyBuilder('likes')
    },
    get Visits() {
        return new CacheKeyBuilder('visits')
    },
    get AppSettings() {
        return new CacheKeyBuilder('app-settings')
    },
    get ConfirmRegistration() {
        return new CacheKeyBuilder('confirm-registration')
    },
    get Categories() {
        return new CacheKeyBuilder('categories')
    },
    get RehydrateSession() {
        return new CacheKeyBuilder('rehydrate-session')
    },
    get XmasPagePing() {
        return new CacheKeyBuilder('xmas-page-ping')
    },
    get XmasMessage() {
        return new CacheKeyBuilder('xmas-message')
    },
    get XmasCandles() {
        return new CacheKeyBuilder('xmas-candles')
    },
    get TypistRound() {
        return new CacheKeyBuilder('typist-round')
    },
    get LevelNames() {
        return new CacheKeyBuilder('level-names')
    },
    get Level() {
        return new CacheKeyBuilder('level')
    },
    get LevelCreate() {
        return new CacheKeyBuilder('level-create')
    },
    get AnagramMap() {
        return new CacheKeyBuilder('word-anagram-map')
    },
    get WordFrequencies() {
        return new CacheKeyBuilder('word-frequencies')
    },
    get GymRoutines() {
        return new CacheKeyBuilder('gym-routines')
    },
    get GymExercises() {
        return new CacheKeyBuilder('gym-exercises')
    },
    get GymOptions() {
        return new CacheKeyBuilder('gym-options')
    },
    get ActivityFeed() {
        return new CacheKeyBuilder('activity-feed')
    },
}
