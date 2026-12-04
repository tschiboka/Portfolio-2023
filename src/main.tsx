import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app'
import { router } from './routes'
import './main.styles.scss'

const root = document.getElementById('root')

if (!root) throw new Error('Root element not found')

createRoot(root).render(
    <StrictMode>
        <App router={router} />
    </StrictMode>,
)
