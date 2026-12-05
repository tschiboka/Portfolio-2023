import XmasTree from '@projects/assets/xmas/xmas_tree.png'
import { useNavigate } from 'react-router-dom'
import { Paths } from '@common-utils'
import { Button, Heading, Paragraph } from '@common-ux'
import '../Home.styles.scss'

export const GuestHome = () => {
    const navigate = useNavigate()
    const handleXmasClick = () => navigate(Paths.Client.Projects.Xmas)

    return (
        <div className="GuestHome">
            <Heading as="h2">Welcome, friends!</Heading>
            <div className="Xmass-welcome">
                <div className="Xmass-welcome-text">
                    <Paragraph>
                        I've opened this little corner of my portfolio so you can play around with
                        my Christmas project — an Arduino-powered nativity scene you can send
                        messages to, plus remote-controlled Advent candles you can switch on and off
                        from here. Only the home and Xmas pages are accessible for guest accounts,
                        but feel free to send a festive message to the setup.
                    </Paragraph>
                    <Paragraph>Enjoy, and have a wonderful Christmas season! Ho-ho-hooo.</Paragraph>
                </div>
                <div className="Xmass-welcome-image">
                    <img src={XmasTree} alt="Xmas Tree" style={{ width: '100%' }} />
                </div>
            </div>
            <Button className="button" onClick={handleXmasClick}>
                Xmas Corner
            </Button>
            <div className="Padding-Test">
                <span>padded child</span>
            </div>
        </div>
    )
}
