/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Paths } from '@common-utils'
import { Heading, Paragraph, Link, Stack, Main } from '@common-ux'
import './RouteError.styles.scss'

/**
 * What the router shows when a path matches no route.
 *
 * @example
 * <RouteError />
 */
export const RouteError = () => (
    <Main className="route-error">
        <Stack align="center" gap="16">
            <Heading as="h1" align="center">
                404 — Page not found
            </Heading>
            <Paragraph align="center">
                The page you are looking for does not exist or has moved.
            </Paragraph>
            <Link to={Paths.Client.Portfolio.Home}>Back to home</Link>
        </Stack>
    </Main>
)
