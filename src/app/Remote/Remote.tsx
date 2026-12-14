/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Link } from 'react-router-dom'
import { Paths } from '@common-utils'
import { Button, Heading, Main, Section, Stack } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'
import './Remote.styles.scss'

type RemoteProps = {
    path: string
}

/**
 * The remote screen.
 *
 * @param props - the page's path, which the screen shell takes.
 * @example
 * <Remote path="/remote" />
 */
export const Remote = ({ path }: RemoteProps) => (
    <Screen title="tschiboka | Remote" path={path} loginRequired variant="app" pageName="Remote">
        <Main>
            <Section>
                <Heading as="h1">Remote</Heading>
                <Stack.Horizontal className="Remote__buttons" gap="16" align="start" wrap>
                    <Button as={Link} to={Paths.Client.Projects.Gym}>
                        Gym
                    </Button>
                </Stack.Horizontal>
            </Section>
        </Main>
    </Screen>
)
