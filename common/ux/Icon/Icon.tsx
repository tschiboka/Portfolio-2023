import { IconConstants } from './Icon.constants'
import type { IconProps } from './Icon.types'

/**
 * An inline SVG mark from the outline set.
 *
 * @param props - the mark it draws, and how large and in what colour.
 * @example
 * <Icon name="chart" size={20} />
 */
export const Icon = ({
    name,
    size = IconConstants.defaultSize,
    color = 'currentColor',
    className,
    style,
}: IconProps) => {
    const iconPaths = IconConstants.paths[name]
    return (
        <svg
            className={className}
            role="img"
            aria-label={name}
            data-icon={name}
            width={size}
            height={size}
            viewBox={IconConstants.viewBox}
            fill={IconConstants.fill}
            stroke={color}
            strokeWidth={IconConstants.strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ display: 'inline-block', verticalAlign: 'middle', ...style }}
        >
            {iconPaths.map((d) => (
                <path key={d} d={d} />
            ))}
        </svg>
    )
}
