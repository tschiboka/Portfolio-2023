import type { SpacerProps } from './Spacer.types'

/**
 * Spacing set explicitly, where a stack's gap cannot reach.
 *
 * @param props - how much space, and along which axis.
 * @example
 * <Spacer size={24} />
 */
export const Spacer = ({ size, axis = 'vertical', ariaLabel }: SpacerProps) => (
    <div
        aria-hidden={ariaLabel ? undefined : true}
        aria-label={ariaLabel}
        style={{
            width: axis === 'horizontal' ? `${size}px` : undefined,
            height: axis === 'vertical' ? `${size}px` : undefined,
            flexShrink: 0,
        }}
    />
)
