import { render } from '@testing-library/react'
import { CodeAccessor } from './Code.accessor'
import { Accessor } from '../Accessor'
import { Code as CodeComponent } from '../../Code'
import type { CodeProps } from './Code.types'

/**
 * The code block a story draws, and the parts it shows.
 *
 * @param label - the block's aria label.
 */
export const Code = Object.assign(
    (label: string): CodeAccessor => {
        const element = Accessor.screen.getByLabelText(label)
        return new CodeAccessor(element, `Code('${label}')`)
    },
    {
        Set: {
            mock: (props: CodeProps) => render(<CodeComponent {...props} />),
        },
    },
)
