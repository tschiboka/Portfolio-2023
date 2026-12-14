import { Box, CodeText, Stack, Text } from '@common-ux'
import { Field } from './Field'
import type { ActivityMessageDetails } from '@common-types'

/**
 * The body a message row opens: who wrote it, and what they said.
 *
 * @param props - the message details the row carried.
 * @example
 * <MessageContent details={details} />
 */
export const MessageContent = ({ details }: { details: ActivityMessageDetails }) => (
    <Stack.Vertical gap="8">
        <Field label="Name">
            <Text>{details.name}</Text>
        </Field>
        <Field label="Email">
            <CodeText>{details.email}</CodeText>
        </Field>
        <Field label="Phone">
            <Text>{details.phone ?? 'N/A'}</Text>
        </Field>
        <Field label="Read">
            <Text>{details.isRead ? 'Yes' : 'No'}</Text>
        </Field>
        <Field label="Message">
            <Box
                padding="12"
                background="surface"
                borderRadius="md"
                style={{ whiteSpace: 'pre-wrap' }}
            >
                <Text>{details.message}</Text>
            </Box>
        </Field>
    </Stack.Vertical>
)
