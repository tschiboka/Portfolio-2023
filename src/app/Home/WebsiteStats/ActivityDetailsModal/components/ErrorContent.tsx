import { Box, Code, CodeText, Stack, Text } from '@common-ux'
import { Field } from './Field'
import type { ActivityErrorDetails } from '@common-types'

/**
 * The body an error row opens: what failed, and the stack when the log carries one.
 *
 * @param props - the error details the row carried.
 * @example
 * <ErrorContent details={details} />
 */
export const ErrorContent = ({ details }: { details: ActivityErrorDetails }) => (
    <Stack.Vertical gap="12">
        <Field label="Error">
            <CodeText>{details.name}</CodeText>
        </Field>
        <Field label="Message">
            <Text>{details.message}</Text>
        </Field>
        {details.stack && (
            <Stack.Vertical gap="4">
                <Text weight="semibold" tone="muted" size="sm">
                    Stack Trace
                </Text>
                <Box
                    background="surface"
                    borderRadius="md"
                    padding="12"
                    style={{ maxHeight: 300, overflow: 'auto' }}
                >
                    <Code language="javascript" content={details.stack} />
                </Box>
            </Stack.Vertical>
        )}
    </Stack.Vertical>
)
