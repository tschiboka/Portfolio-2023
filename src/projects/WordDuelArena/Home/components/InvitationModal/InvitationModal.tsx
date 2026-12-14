/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { nanoid } from 'nanoid'
import { Modal, Navigation } from '@projects/WordDuelArena/common'
import { ModalAction } from '@projects/WordDuelArena/common/components/Modal/Modal.types'
import './InvitationModal.styles.css'

/**
 * The invitation dialog: the link that carries a new session, and the way into it.
 *
 * @example
 * <InvitationModal />
 */
export const InvitationModal = () => {
    const navigate = useNavigate()
    const sessionIdRef = useRef(nanoid())
    const sessionId = sessionIdRef.current

    const [sessionLink, setSessionLink] = useState<string>('')
    const [copied, setCopied] = useState(false)

    const copySessionLink = async () => {
        if (!sessionLink) return

        await navigator.clipboard.writeText(sessionLink)
        setCopied(true)
    }

    useEffect(() => {
        const link = Navigation.generateShareableLink({
            path: Navigation.SESSION,
            params: { sessionId },
        })
        setSessionLink(link)
        // eslint-disable-next-line react-hooks/exhaustive-deps -- sessionId is a ref, stable for the component's life
    }, [])

    const navigateToSession = () => {
        if (!sessionId) return
        void navigate(
            Navigation.createPath({
                path: Navigation.SESSION,
                params: { sessionId },
            }),
        )
    }

    const actions: ModalAction[] = [
        {
            label: 'Copy Link',
            onClick: () => void copySessionLink(),
        },
        { label: 'Enter Game', onClick: navigateToSession },
    ]

    return (
        <div className="modal invitation-modal">
            <Modal.Header title="Invite a Friend" />
            <Modal.Body>
                <p>
                    Copy and share this link with your friend to invite them into the duel. Once
                    they join, the game will start automatically.
                </p>
                <code className="session-link">{sessionLink}</code>
                {copied && <p>Link copied to clipboard!</p>}
                <Modal.Actions actions={actions} />
            </Modal.Body>
        </div>
    )
}
