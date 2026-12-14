/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
type WordPreviewProps = {
    letters: string
}

/**
 * The word the drag is spelling, shown above the wheel.
 *
 * @param props - the letters touched so far.
 * @example
 * <WordPreview letters="TRAIN" />
 */
export const WordPreview = ({ letters }: WordPreviewProps) =>
    letters && <div className="word-preview">{letters}</div>
