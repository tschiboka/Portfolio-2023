import XmasTree from '@projects/assets/xmas/xmas_tree.png'
import { useNavigate } from 'react-router-dom'
import { Paths } from '@common-utils'
import { Box, Button, Figure, Heading, Paragraph, Stack } from '@common-ux'
import '../Home.styles.scss'

/**
 * The dashboard a guest lands on.
 *
 * @example
 * <GuestHome />
 */
export const GuestHome = () => {
    const navigate = useNavigate()

    return (
        <Stack.Vertical className="GuestHome" gap="16">
            <Heading as="h2">Welcome, friends!</Heading>
            <Box className="GuestHome__welcome">
                <Stack.Vertical className="GuestHome__welcome-text" gap="8">
                    <Paragraph>
                        I've opened this little corner of my portfolio so you can play around with
                        my Christmas project — an Arduino-powered nativity scene you can send
                        messages to, plus remote-controlled Advent candles you can switch on and off
                        from here. Only the home and Xmas pages are accessible for guest accounts,
                        but feel free to send a festive message to the setup.
                    </Paragraph>
                    <Paragraph>Enjoy, and have a wonderful Christmas season! Ho-ho-hooo.</Paragraph>
                </Stack.Vertical>
                <Figure className="GuestHome__welcome-image" src={XmasTree} alt="Xmas Tree" />
            </Box>
            <Button onClick={() => navigate(Paths.Client.Projects.Xmas)}>Xmas Corner</Button>
        </Stack.Vertical>
    )
}
