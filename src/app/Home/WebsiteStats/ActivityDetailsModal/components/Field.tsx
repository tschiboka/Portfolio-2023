import { Box, Stack, Text } from '@common-ux'
import type { ReactNode } from 'react'

type FieldProps = {
    label: string
    children: ReactNode
}

/**
 * One labelled row of a detail body: the label fixed, the value taking the rest.
 *
 * @param props - the label, and the value beside it.
 * @example
 * <Field label="Path" value={row.path} />
 */
export const Field = ({ label, children }: FieldProps) => (
    <Stack.Horizontal gap="12" align="start">
        <Box style={{ minWidth: 80, flexShrink: 0 }}>
            <Text weight="semibold" tone="muted" truncate>
                {label}
            </Text>
        </Box>
        <Box style={{ flex: 1 }}>{children}</Box>
    </Stack.Horizontal>
)
