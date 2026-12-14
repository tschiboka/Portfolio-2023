/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { InlineReference as UxInlineReference } from '@common-ux'
import type { Reference } from '../References'
import './InlineReference.scss'

type InlineReferenceProps = {
    reference: Reference
}

/**
 * One reference, marked where the article names it.
 *
 * @param props - the reference to show.
 * @example
 * <InlineReference reference={reference} />
 */
export const InlineReference = ({ reference }: InlineReferenceProps) => (
    <UxInlineReference reference={reference} />
)
