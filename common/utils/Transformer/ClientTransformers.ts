import type {
    TransformerVerb,
    TransformerVerbs,
    TransformerSurface,
} from './ClientTransformers.types'

/**
 * Builds a `<Domain>Transformer` — every verb is on the result, always:
 * `DomainTransformers.Get('visits')` and `.Post(payload)` both type-check.
 *
 * A verb the caller did not implement throws when called, naming the missing verb, so the
 * surface is complete but nothing is silently mapped by the wrong rule.
 *
 * @template TInput - the shape a feature sends.
 * @template TOutput - the shape it receives.
 * @template TContext - what a verb is given besides the input.
 * @param verbs - the mapping each verb runs, which may leave verbs out.
 * @returns the surface, every verb present, the ones left out throwing when called.
 */
export const ClientTransformers = <TInput, TOutput, TContext = never>(
    verbs: TransformerVerbs<TInput, TOutput, TContext>,
): TransformerSurface<TInput, TOutput, TContext> => {
    const reportNotImplemented = (verb: TransformerVerb) => (): never => {
        throw new Error(`${verb} is not implemented`)
    }

    return {
        Get: verbs.Get ?? reportNotImplemented('Get'),
        Post: verbs.Post ?? reportNotImplemented('Post'),
        Put: verbs.Put ?? reportNotImplemented('Put'),
        Patch: verbs.Patch ?? reportNotImplemented('Patch'),
        Delete: verbs.Delete ?? reportNotImplemented('Delete'),
    }
}
