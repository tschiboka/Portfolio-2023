import { Link as RouterLink } from 'react-router-dom'
import { Regexp } from '@common-utils'
import type { LinkProps } from './Link.types'
import './Link.styles.css'

/**
 * A link inside the app or out of it, opening a new tab where it leaves.
 *
 * @param props - where it points, and what it shows.
 * @example
 * <Link to="/about">About</Link>
 */
export const Link = (props: LinkProps) => {
    const isExternal = (url: string): boolean => Regexp.ExternalUrl.test(url)

    const { children, className, style, ariaLabel, title, onClick } = props
    const cls = `link${className ? ` ${className}` : ''}`

    // eslint-disable-next-line standards/predicate-case -- the comparison narrows props to LinkAsRoute, which props.target and props.rel rely on
    if ('to' in props && props.to !== undefined) {
        const target = props.target ?? (isExternal(props.to) ? '_blank' : undefined)
        const rel = props.rel ?? (isExternal(props.to) ? 'noopener noreferrer' : undefined)
        return (
            <RouterLink
                className={cls}
                style={style}
                aria-label={ariaLabel}
                title={title}
                onClick={onClick}
                to={props.to}
                target={target}
                rel={rel}
            >
                {children}
            </RouterLink>
        )
    }

    const { href, download } = props
    return (
        <a
            className={cls}
            style={style}
            aria-label={ariaLabel}
            title={title}
            onClick={onClick}
            href={href}
            download={download}
            {...(isExternal(href) && { target: '_blank', rel: 'noopener noreferrer' })}
        >
            {children}
        </a>
    )
}
