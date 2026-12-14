import SyntaxHighlighter from 'react-syntax-highlighter'
import { AiFillSave } from 'react-icons/ai'
import { useState } from 'react'
import { Browser, DateTime } from '@common-utils'
import { tschibokaDark } from './Code.theme'
import type { AccessibleProps } from '../index.types'
import './Code.styles.css'

type CodeProps = AccessibleProps & {
    fileName?: string
    language: string
    content: string
    highlightRow?: [number]
}

/**
 * A code block with its file name, language and a copy control.
 *
 * @param props - what the element is given.
 * @example
 * <Code language="ts" content={source} fileName="Example.ts" />
 */
export const Code = ({ fileName, language, content, ariaLabel, className, style }: CodeProps) => {
    const [showCopyMessage, setShowCopyMessage] = useState(false)
    return (
        <div aria-label={ariaLabel} className={className ?? 'Code'} style={style}>
            <div className="Code__header">
                <span className="Code__file-name">{fileName}</span>
                <span className="Code__language">[{language}]</span>
                {showCopyMessage && <span className="Code__copy-message">Copied</span>}
                <AiFillSave
                    className="Code__copy-icon"
                    onClick={() => {
                        setShowCopyMessage(true)
                        const messageDelay = setTimeout(() => {
                            setShowCopyMessage(false)
                            clearTimeout(messageDelay)
                        }, DateTime.Units.Ms.fromSec(2))
                        void Browser.copyToClipboard(content)
                    }}
                />
            </div>
            <SyntaxHighlighter language={language} style={tschibokaDark}>
                {content}
            </SyntaxHighlighter>
        </div>
    )
}
