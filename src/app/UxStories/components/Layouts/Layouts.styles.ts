import type { CSSProperties } from 'react'

export const LayoutsStyles = {
    getCellStyle: (height?: number): CSSProperties => ({
        padding: '8px 16px',
        background: 'var(--black-3)',
        border: '1px solid var(--accent-dark-3)',
        borderRadius: 6,
        minHeight: height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    }),
}
