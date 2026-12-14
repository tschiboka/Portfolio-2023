import { ApiTransformers } from './ApiTransformers'
import { ClientTransformers } from './ClientTransformers'

/**
 * The transformers: `Api` shapes a document for the wire, `Client` shapes a surface for a feature.
 *
 * @example
 * ApiTransformers.Visit.one(visit)
 */
export const Transformer = { Api: ApiTransformers, Client: ClientTransformers }
