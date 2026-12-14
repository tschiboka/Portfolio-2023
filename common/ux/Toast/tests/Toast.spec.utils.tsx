import { render } from '@testing-library/react'
import { Toast } from '../index'
import { Test } from '../../Test'
import type { ReactNode } from 'react'
import type { ToastProps } from '../Toast.types'

/** Renders one toast and hands back the accessor that reads it. */
const renderToast = (props: ToastProps) => {
    render(<Toast.Item {...props} />)
    return Test.Toast(props.title)
}

/** Renders a stack around the toasts it is given, and hands the render back. */
const renderStack = (children: ReactNode) => render(<Toast.Stack>{children}</Toast.Stack>)

export const ToastTestUtils = { renderToast, renderStack }
