import { extractAxiosData } from './extractAxiosData'
import { extractEntities } from './extractEntities'
import { mergeApiStatuses } from './mergeStatus'
import { RequestBuilder } from './RequestBuilder'
import { FeatureQuery } from './FeatureQuery'
import { getErrorMessage } from './errorMessage'
import { ApiClient } from './ApiClient'
import { CacheKeyBuilder } from './CacheKeyBuilder'
import { QueryKey } from './QueryKey'

export const Query = {
    ApiClient,
    CacheKeyBuilder,
    QueryKey,
    extractAxiosData,
    extractEntities,
    getErrorMessage,
    mergeApiStatuses,
    FeatureQuery,
    RequestBuilder,
}
export type { ApiFailure, ApiFailureEvent, ApiFailureHandler } from './ApiClient.types'
export type { CacheKey } from './QueryKey.types'
export type { FeatureQueryBuilt, FeatureQueryChainer } from './FeatureQuery.types'
export type { ErrorResponse, MergedApiStatus } from './MergeStatus.types'
