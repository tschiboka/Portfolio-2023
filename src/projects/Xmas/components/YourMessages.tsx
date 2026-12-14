import { AccessGuard } from '@shared-components/AccessGuard'
import { Heading } from '@common-ux'
import { Table } from '@common-ux/Table/Table'
import { YourMessagesColumns } from './YourMessages.columns'
import { XmasTransformers } from '../Xmas.transformers'
import type { YourMessagesProps } from './YourMessages.types'

/**
 * The messages the signed-in reader left, shown to everyone but an admin.
 *
 * @param props - the messages to list.
 * @example
 * <YourMessages messages={messages} />
 */
export const YourMessages = ({ messages }: YourMessagesProps) =>
    messages ? (
        <AccessGuard
            guards={[
                {
                    unless: { type: 'capability', capabilities: ['admin'] },
                    then: { mode: 'hidden' },
                },
            ]}
        >
            <Heading>Your Messages</Heading>
            <Table
                className="message-wall"
                data={messages.map(XmasTransformers.toMessageRow)}
                columns={YourMessagesColumns}
                rowAriaLabel="Your message"
            />
        </AccessGuard>
    ) : null
