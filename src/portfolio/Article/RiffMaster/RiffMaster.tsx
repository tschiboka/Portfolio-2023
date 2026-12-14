/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import buildGiutarStockImg from '@portfolio/assets/blog/riffMaster/BuildGuitarStockPhoto.png'
import guitarImg from '@portfolio/assets/about/RiffMaster.png'
import neckDistancesImg from '@portfolio/assets/blog/riffMaster/NeckDistances.png'
import fretArrangementsImg from '@portfolio/assets/blog/riffMaster/FretArrangements.png'
import neckDesignImg from '@portfolio/assets/blog/riffMaster/NeckDesign.png'
import fretDesignImg from '@portfolio/assets/blog/riffMaster/FretDesign.png'
import neckCoverDesignImg from '@portfolio/assets/blog/riffMaster/NeckCoverDesign.png'
import keyBoardScanningImg from '@portfolio/assets/blog/riffMaster/KeyboardScanning.png'
import fretBoardDevelopmentImg from '@portfolio/assets/blog/riffMaster/FretBoardDevelopment.jpg'
import fretMatrixImg from '@portfolio/assets/blog/riffMaster/FretMatrix.png'
import fretWiringImg from '@portfolio/assets/blog/riffMaster/FretWiring.jpg'
import completeFretWiringImg from '@portfolio/assets/blog/riffMaster/CompleteFretWiring.png'
import neckDevelopmentImg from '@portfolio/assets/blog/riffMaster/NeckDevelopment_2.png'
import bodyDesignImg from '@portfolio/assets/blog/riffMaster/BodyDesign.png'
import bodySupportImg from '@portfolio/assets/blog/riffMaster/BodySupport.png'
import bodyFrontCoverImg from '@portfolio/assets/blog/riffMaster/BodyFrontCover.jpg'
import bendingImg from '@portfolio/assets/blog/riffMaster/Bending.jpg'
import supportElementsImg from '@portfolio/assets/blog/riffMaster/SupportElements.jpg'
import neckCoverImg from '@portfolio/assets/blog/riffMaster/NeckCovers.jpg'
import neckBodyJointImg from '@portfolio/assets/blog/riffMaster/BodyNeckJoint.jpg'
import paintedImg from '@portfolio/assets/blog/riffMaster/Pained.jpg'
import strumMechanismImg from '@portfolio/assets/blog/riffMaster/StrumMechanism.png'
import strumComponentsImg from '@portfolio/assets/blog/riffMaster/StrumComponents.png'
import strumAssemblyImg1 from '@portfolio/assets/blog/riffMaster/StrumAssembly_1.png'
import strumAssemblyImg2 from '@portfolio/assets/blog/riffMaster/StrumAssembly_3.png'
import strumAssemblyImg3 from '@portfolio/assets/blog/riffMaster/StrumAssembly_2.png'
import strumWiring from '@portfolio/assets/blog/riffMaster/StrumWiring.jpg'
import strumDesignImg from '@portfolio/assets/blog/riffMaster/StrumDesign.png'
import toggleLEDsDesignImg from '@portfolio/assets/blog/riffMaster/ToggleandLEDsDesign.png'
import arduinoWiringImg from '@portfolio/assets/blog/riffMaster/ArduinoWiring.jpg'
import toggleImg from '@portfolio/assets/blog/riffMaster/Toggle.jpg'
import assembledStrumImg from '@portfolio/assets/blog/riffMaster/AssembledStrum.png'
import protocolImg from '@portfolio/assets/blog/riffMaster/Protocol.png'
import debounceImg from '@portfolio/assets/blog/riffMaster/Debounce.png'
import headStockDesignImg from '@portfolio/assets/blog/riffMaster/HeadStock.png'
import headStockBackImg from '@portfolio/assets/blog/riffMaster/HeadStockBack.jpg'
import headStockFrontImg from '@portfolio/assets/blog/riffMaster/HeadStockFront.jpg'
import saddleImg from '@portfolio/assets/blog/riffMaster/Saddle.jpg'
import controllerCode from '@portfolio/assets/blog/files/riffmaster/controller.txt'
import dissertation from '@portfolio/assets/blog/files/riffmaster/Dissertation_Online.pdf'
import { FiDownload } from 'react-icons/fi'
import { Paths } from '@common-utils'
import { Button, Code, Heading, Link, List, Paragraph, Section } from '@common-ux'
import { Figure } from '@shared-components/Figure'
import { RiffMasterCode } from './RiffMaster.code'
import { Article } from '../Article'
import { getReferenceList } from '../References.data'
import { InlineReference } from '../components/InlineReference'
import './RiffMaster.scss'

type RiffMasterProps = {
    pageName: string
    path: string
}

/**
 * Project RiffMaster: the browser guitar console and music studio.
 *
 * @param props - the page's name and path, which the article shell takes.
 * @example
 * <RiffMaster pageName="Guitar Console" path={path} />
 */
export const RiffMaster = ({ pageName, path }: RiffMasterProps) => {
    const references = getReferenceList(path)
    return (
        <Article path={path} pageName={pageName} title="Guitar Console">
            <Heading as="h1">Project RiffMaster</Heading>
            <Section>
                <Heading as="h2" className="riffmaster">
                    Building a Digital Guitar Instrument with a Web App
                </Heading>
                <Figure
                    image={buildGiutarStockImg}
                    size="md"
                    alt="Guitar Building"
                    zoomAllowed={false}
                />
                <Paragraph>
                    We all know the pain when it comes to choosing a dissertation topic, and it is
                    exponentially more excruciating when our project must also be implemented for
                    more practical disciplines, such as computer science and software engineering.
                    While originality is encouraged, graduates must also consider the feasibility
                    and the relatively short deadline. This digital guitar project idea was born in
                    my internal struggle to be innovative and create a project that might contribute
                    to the greater good with some educational and entertainment aspects.
                </Paragraph>
                <Button variant="secondary" href={dissertation} download>
                    Documentation
                    <FiDownload />
                </Button>
            </Section>
            <Section>
                <Heading as="h2" className="riffmaster">
                    Project Outline
                </Heading>
                <Paragraph>
                    Create a bespoke music experience by developing a hardware device and
                    accompanying software that offers a naturalistic guitar layout for learning and
                    playing. The device's minimalistic design ensures affordability while connecting
                    via USB to an online platform. This comprehensive solution aims to enhance
                    guitar skill development through playful learning of riffs, chords, and songs.
                </Paragraph>
            </Section>
            <Section>
                <Heading as="h2" className="riffmaster">
                    The Guitar
                </Heading>
                <Paragraph>
                    First, we need to build a digital guitar with the following features: realistic
                    guitar dimensions and shape, USB connection, 20 fret buttons in six rows, strum
                    bar switches, three LEDs and a power toggle. Our instrument will feature an
                    Arduino board to detect and communicate user interactions through USB;
                    therefore, an Arduino Due will be used, as it has plenty of digital pins and has
                    bidirectional USB communication (can act as an external keyboard).
                    Alternatively, Arduino Leonardo or Mega can also be used.
                </Paragraph>
                <Figure
                    image={guitarImg}
                    className="guitar riffmaster"
                    size="lg"
                    bgColor="#111"
                    alt="The Final Guitar Instrument"
                    caption="The Final Guitar Instrument"
                />
                <Paragraph>
                    I used a Gibson Les Paul template
                    <InlineReference reference={references[2]} />
                    to ensure the instrument had appropriate dimensions and shape. Although Les Paul
                    is designed for electric guitars, we can build it semi-acoustic to fit the
                    electric components in the body cavity.
                </Paragraph>
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Building the Neck
                </Heading>
                <Paragraph>
                    The user will interact with a range of buttons in a mesh arrangement to
                    communicate which string has active finger press positions associated. Hence,
                    the neck width and depth must be small enough that all six buttons on a fret may
                    be pressed simultaneously with an index finger for barre chords. However, the
                    neck must be wide enough to leave sufficient space for the electronics (42-57mm
                    for Les Paul). Our console's neck will have a constant width to simplify the
                    hardware development, and 50mm is a compromise that satisfies usability
                    requirements while sufficient for allocating all electrical components. The
                    length of the neck is the standard 460mm, and the fret distances are calculated
                    with the golden ratio.
                </Paragraph>
                <Figure
                    image={neckDistancesImg}
                    size="lg"
                    bgColor="white"
                    alt="Guitar Neck Distances"
                    caption="Guitar Neck Distances"
                />
                <Paragraph>
                    We will use polystyrene sheets for the prototype in two thickness sizes: 2mm for
                    bending and 3mm for structure. Polystyrene sheets are available in most hardware
                    shops; they are cheap (£30-50), bend on heat well, are relatively light, can be
                    cut without specialised tools, and are excellent electrical insulators. The
                    guitar neck requires no bending, but we can use the 2mm plastic to cut our
                    template to reduce the thickness of the neck.
                </Paragraph>
                <Figure
                    image={fretArrangementsImg}
                    size="lg"
                    bgColor="white"
                    alt="Fret Arrangements"
                    caption="Fret Arrangements"
                />
                <Paragraph>
                    The drill holes will be evenly allocated alongside the fret's axis, distributing
                    the buttons comfortably with 0.7mm wide switch legs in rectangular arrangements.
                </Paragraph>
                <Figure
                    image={neckDesignImg}
                    size="lg"
                    bgColor="white"
                    alt="Neck Design"
                    caption="Neck Design"
                />
                <Paragraph>
                    We also need 20 fret pieces from the 2mm material, so our frets may receive
                    string supports with grooves, which offer protection for tactile switches,
                    provide guides to the users' hands, and can keep actual strings in place for an
                    optional stringed solution.{' '}
                </Paragraph>
                <Figure
                    image={fretDesignImg}
                    size="md"
                    bgColor="white"
                    alt="Fret Design"
                    caption="Fret Design"
                />
                <Figure
                    image={fretBoardDevelopmentImg}
                    size="md"
                    alt="Fretboard Development"
                    caption="Fretboard Development"
                />
                <Paragraph>
                    The buttons will face towards the user's fingers; therefore, no electronic
                    components may be allocated to the otherwise compressed interface. The switch
                    legs must lead through the drill holes by wire extensions to reach the backside
                    circuit. The electronics must be protected from physical impacts; therefore, a
                    back cover and side protection are required. Moreover, the neck length must be
                    extended to hold the neck in the instrument body securely.
                </Paragraph>
                <Figure
                    image={neckCoverDesignImg}
                    size="md"
                    bgColor="white"
                    alt="Neck Cover Design"
                    caption="Neck Cover Design"
                />
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Wiring the Neck
                </Heading>
                <Paragraph>
                    As I mentioned, we will use mesh wiring for our buttons in a 6 x 20 matrix.
                    Keyboards and keypads often use matrices to consolidate greater numbers of
                    switches to microcontroller pins. When a key is pressed, a column wire contacts
                    a row wire and completes a circuit. The keyboard controller detects this closed
                    circuit and registers it as a key press.
                    <InlineReference reference={references[0]} />
                    For example, PC keyboards usually range from 63 to 105 keys arranged in a
                    matrix. Meshing the switch wires would result in a drastically reduced digital
                    pin requirement. Matrix keyboards use scanning algorithms to detect button
                    presses, where rows and columns are individually read. After reengineering
                    different matrix examples, I boiled down the algorithms to this simple version:
                </Paragraph>
                <Figure
                    image={keyBoardScanningImg}
                    size="md"
                    bgColor="white"
                    alt="Keyboard Scanning"
                    caption="Keyboard Scanning"
                />
                <Paragraph>
                    We may wire up our button matrix with any N1 range diode to eliminate keypress
                    ghosting and masking issues. (I used N14007 diodes).
                </Paragraph>
                <Figure
                    image={fretMatrixImg}
                    size="md"
                    bgColor="white"
                    alt="Fretboard Matrix"
                    caption="Fretboard Matrix"
                />
                <Paragraph>
                    I used universal PCBs pasted on the backside of the fretboard to simplify
                    soldering. Additionally, I used six stripped wires for the columns to reduce a
                    substantial amount of extra wiring. These stripped wires serve as buses to the
                    Arduino column digital pins.
                </Paragraph>
                <Figure
                    image={fretWiringImg}
                    size="md"
                    bgColor="white"
                    alt="Fret Wiring"
                    caption="Fret Wiring"
                />
                <Paragraph>
                    Finally, we can connect the row and column wires to our Arduino. Although the
                    choice of digital pins may seem arbitrary, the reason I used these pins is that
                    some of my digital pins were faulty. Ideally, I could use pins 22-52, but the
                    main point is that row, and column wires should be close enough to tape them
                    together. (Otherwise, there will be a lot of messy wiring.)
                </Paragraph>
                <Figure
                    image={completeFretWiringImg}
                    size="md"
                    bgColor="white"
                    alt="Complete Fret Wiring"
                    caption="Complete Fret Wiring"
                />
                <Figure
                    image={neckDevelopmentImg}
                    size="md"
                    bgColor="white"
                    alt="Neck Development"
                    caption="Neck Development"
                />
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Testing the Fretboard
                </Heading>
                <Paragraph>
                    Our first milestone is to read the device's state. When state change happens,
                    they are communicated through USB as sequences of emulated keyboard presses. We
                    may use simplified state machines to determine currently activated switches. We
                    must differentiate previous and current conditions for frets/strums. We allocate
                    a pair of 6/20 2D matrices and length-six arrays for the frets and strums. The
                    initial values are reversed as we used pull-up resistors: zero means pressed,
                    and one means released.
                </Paragraph>
                <Code
                    fileName="controller.ino"
                    language="arduino"
                    content={RiffMasterCode.arduinoInitialisation}
                />
                <Paragraph>
                    Next, we need to initialise our digital pins. We may apply Arduino's internal
                    pull-up resistor because we did not use resistors in our circuitry.
                </Paragraph>
                <Code
                    fileName="controller.ino"
                    language="arduino"
                    content={RiffMasterCode.pinSetup}
                />
                <Paragraph>
                    We activate the column pins with each loop and read individual row values,
                    updating the previous and current button states. We can test our buttons on the
                    serial monitor with the following code snippet:
                </Paragraph>
                <Code
                    fileName="controller.ino"
                    language="arduino"
                    content={RiffMasterCode.fretTest}
                />
            </Section>
            <Section>
                <Heading as="h2" className="riffmaster">
                    Building the Guitar Body
                </Heading>
                <Paragraph>
                    The main right-hand component is the strum unit, which triggers events that
                    produce sound effects or gameplay actions. But beyond the strum, the
                    instrument's body must allocate a standard-size on/off toggle, LEDs, USB
                    connection, and support elements to attach the neck, cover, and body. Hand
                    manufacturing constraints the range of executable solutions, like bending
                    perfect curves from plastic or creating parts that fit surgically together, and
                    our design must consider an acceptable tolerance of ±1mm.
                </Paragraph>
                <Figure
                    image={bodyDesignImg}
                    size="md"
                    bgColor="white"
                    alt="Guitar Body Design"
                    caption="Guitar Body Design"
                />
                <Paragraph>
                    We cut two identical sheets for the guitar body's front and back cover, and the
                    front piece must be drilled for the toggle switch and three LEDs.
                </Paragraph>
                <Figure
                    image={bodyFrontCoverImg}
                    size="md"
                    bgColor="white"
                    alt="Guitar Body Front Cover"
                    caption="Guitar Body Front Cover"
                />
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Bending the Side Piece
                </Heading>
                <Paragraph>
                    A wooden template body was created to bend the side walls to the appropriate
                    curvatures because several attempts of free-handed bending resulted in broken
                    pieces of already cut material. Although the polystyrene side piece reacted to
                    the heat, I highly recommend using a hairdryer and proceeding very slowly with
                    the bending.
                </Paragraph>
                <Figure
                    image={bendingImg}
                    size="md"
                    bgColor="white"
                    alt="Bending the Side Piece"
                    caption="Bending the Side Piece"
                />
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Support Elements
                </Heading>
                <Paragraph>
                    The body must be assembled in a way to allow disassembly for servicing. Support
                    units with embedded nuts and screws will hold the body and cover together. These
                    connectors reinforce the device's structural integrity, as the body may be under
                    more stress than other electrical handheld devices. The body must withstand the
                    pressure of the user's right arm's weight without damaging the open-cavity
                    structure. One typical guitar design failure is the weak neck-body connection,
                    resulting in bent or damaged guitar necks. Substantial pulling or pushing forces
                    generate leverage that may easily deform or break the controller apart, and
                    additional components will reinforce the neck to endure reasonable use.
                </Paragraph>
                <Figure
                    image={bodySupportImg}
                    size="md"
                    bgColor="white"
                    alt="Guitar Body Assembly Design"
                    caption="Guitar Body Assembly Design"
                />
                <Figure
                    image={supportElementsImg}
                    size="md"
                    bgColor="white"
                    alt="Guitar Body Support Elements"
                    caption="Guitar Body Support Elements"
                />
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Finalising the Neck Cover
                </Heading>
                <Paragraph>
                    Assuming that we tested the fretboard buttons (and button press combinations),
                    we can finalise the guitar neck with side walls and a removable cover. Not doing
                    it right after the fretboard development and waiting to finish the body first
                    gave me enough time to test the fretboard thoroughly. With the sidewalls,
                    correcting wiring or replacing components in this tight circuit would be a
                    nightmare.
                </Paragraph>
                <Figure
                    image={neckCoverImg}
                    size="md"
                    bgColor="white"
                    alt="Neck Cover"
                    caption="Neck Cover"
                />
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Neck Body Attachment
                </Heading>
                <Paragraph>
                    The neck attachment was the riskiest part of the assembly. Should the neck have
                    failed to hold together precisely, the whole project might have been endangered,
                    as Gorilla glue and CT1 cannot be removed without severe damage.
                </Paragraph>
                <Figure
                    image={neckBodyJointImg}
                    size="md"
                    bgColor="white"
                    alt="Body Neck Joint"
                    caption="Body Neck Joint"
                />
                <Paragraph>
                    We can finish our lovely guitar with a lick of matt black paint.
                </Paragraph>
                <Figure
                    image={paintedImg}
                    size="md"
                    bgColor="white"
                    alt="Painted Guitar Console"
                    caption="Painted Guitar Console"
                />
            </Section>
            <Section>
                <Heading as="h2" className="riffmaster">
                    Strum Unit
                </Heading>
                <Paragraph>
                    Guitars are polyphonic instruments, and strings can be strummed simultaneously.
                    Additionally, guitars produce sound when they are strummed, except hammer-on and
                    pull-up sounds, which are beyond our project's scope. We need to find a
                    straightforward solution to trigger a strum event. For authenticity, we can go
                    one step ahead of Guitar Hero consoles that use swinging mechanical toggle
                    switches for strums and equip our instrument with actual strings. The console
                    strings are attached to fixed points, and one end features a momentary tactile
                    switch, and the other may be set to a screw that adjusts the tension. The switch
                    side can also apply a lever with adjustable tension.
                </Paragraph>
                <Figure
                    image={strumMechanismImg}
                    size="md"
                    bgColor="white"
                    alt="Strum Mechanism"
                    caption="Strum Mechanism"
                />
                <Paragraph>
                    Some of the other feasible solutions are vibration or pressure sensors, ideal
                    for improved versions of the strum mechanism. These could be used as analogue
                    inputs, and some additional features could be implemented, such as muting and
                    strum force. In the future, I intend to experiment with these and create a
                    working analogue solution.
                </Paragraph>
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Strum Unit Design
                </Heading>
                <Paragraph>
                    The strum component is a separate serviceable unit that can be easily removed;
                    therefore, we may create a frame scaffolding for our strings and a hull that
                    hollows in the guitar body. This design assembles the unit from flat plastic
                    pieces that can be pasted together:
                </Paragraph>
                <Figure
                    image={strumComponentsImg}
                    size="md"
                    bgColor="white"
                    alt="Strum Components"
                    caption="Strum Components"
                />
                <Paragraph>We can put our components together in the following way:</Paragraph>
                <Figure
                    image={strumDesignImg}
                    size="md"
                    bgColor="white"
                    alt="Strum Design"
                    caption="Strum Design"
                />
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Strum Assembly
                </Heading>
                <Paragraph>
                    The strum unit was reasonably straightforward to assemble; however, the screws,
                    levers, and string tension adjustments were time-consuming.
                </Paragraph>
                <Figure
                    image={strumAssemblyImg1}
                    size="md"
                    bgColor="white"
                    alt="Strum Component Assembly"
                    caption="Strum Component Assembly"
                />
                <Figure
                    image={strumAssemblyImg2}
                    size="md"
                    bgColor="white"
                    alt="Strum Switches"
                    caption="Strum Switches"
                />
                <Figure
                    image={strumAssemblyImg3}
                    size="md"
                    bgColor="white"
                    alt="Strum Screws and Springs"
                    caption="Strum Screws and Springs"
                />
                <Paragraph>
                    We can wire up our unit and connect it to the Arduino. I used digital pins 16 to
                    35 for the column (fret) and 2 to 7 for the column (row) wires. As I mentioned,
                    my pin layout is affected by faulty digital pins.
                </Paragraph>
                <Figure
                    image={strumWiring}
                    size="md"
                    bgColor="white"
                    alt="Strum Wiring"
                    caption="Strum Wiring"
                />
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Toggle and LEDs
                </Heading>
                <Paragraph>
                    Users should interact with the device without disrupting traditional inputs, and
                    USB keyboard communication may depend on the final communication protocol. The
                    device must have an ON/OFF switch that disables any serial communication towards
                    the computer. Additionally, three LEDs will provide further information about
                    the device's state:
                </Paragraph>
                <List
                    className="ul--riffmaster-leds"
                    items={[
                        {
                            key: 'red',
                            content: (
                                <>
                                    <div className="circle">
                                        <i className="red"></i>
                                    </div>
                                    <strong>Red</strong>: Device connected to USB,
                                </>
                            ),
                        },
                        {
                            key: 'green',
                            content: (
                                <>
                                    <div className="circle">
                                        <i className="green"></i>
                                    </div>
                                    <strong>Green</strong>: USB communication is ON,
                                </>
                            ),
                        },
                        {
                            key: 'blue',
                            content: (
                                <>
                                    <div className="circle">
                                        <i className="blue"></i>
                                    </div>
                                    <strong>Blue</strong>: USB data transfer.
                                </>
                            ),
                        },
                    ]}
                />
                <br />
                <Figure
                    image={toggleLEDsDesignImg}
                    size="md"
                    bgColor="white"
                    alt="Toggle and Leds Wiring Design"
                    caption="Toggle and Leds Wiring Design"
                />
                <Figure
                    image={arduinoWiringImg}
                    size="md"
                    bgColor="white"
                    alt="Arduino Wiring"
                    caption="Arduino Wiring"
                />
                <Figure
                    image={toggleImg}
                    size="md"
                    bgColor="white"
                    alt="Toggle and Leds Wiring"
                    caption="Toggle and Leds Wiring"
                />
                <Paragraph>Finally, we can string up the device.</Paragraph>
                <Figure
                    image={assembledStrumImg}
                    size="md"
                    bgColor="white"
                    alt="Assembled Strum Unit"
                    caption="Assembled Strum Unit"
                />
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Registering Strums
                </Heading>
                <Paragraph>
                    For completeness and common ground, let me include my pin layout and variables
                    that may appear in the upcoming code snippets. Alternatively, you can download
                    the complete controller code{' '}
                    <Link className="inline" href={controllerCode} download>
                        here
                    </Link>
                    .
                </Paragraph>
                <Code
                    fileName="controller.ino"
                    language="arduino"
                    content={RiffMasterCode.constants}
                />
                <Paragraph>First, we need to initialise our pins in the setup function.</Paragraph>
                <Code
                    fileName="controller.ino"
                    language="arduino"
                    content={RiffMasterCode.strumSetup}
                />
                <Paragraph>
                    We can flag cycles where a state change happens by setting a transaction
                    variable false at the beginning of each cycle and flipping it to true whenever a
                    fret change or a state change occurs. The possible state changes are the
                    following: fretboard buttons are pressed/released, or strings are activated or
                    in their default stationary position. These state changes must trigger a
                    controller event by setting the device's transaction state to true.
                </Paragraph>
                <Code
                    fileName="controller.ino"
                    language="arduino"
                    content={RiffMasterCode.setControllerState}
                />
            </Section>
            <Section>
                <Heading as="h2" className="riffmaster">
                    Communication Protocol
                </Heading>
                <Paragraph>
                    There are multiple ways to design device communication, such as MIDI or binary
                    protocols; however, I sought an easy-to-implement version in this scenario. Our
                    Arduino will be used as an external keyboard to communicate with our computer,
                    transferring textual information. But there are over 252 possible state
                    combinations and just 62 alphanumeric values that can be safely used if we use
                    both upper and lower case letters and digits. This means that we will send
                    multiple keypress events. The fewer events are used, the more performant the
                    communication will be, and we may easily fit an event into a two-character
                    combination (3844). On the other hand, creating a logical mapping between
                    character pairs and events is cumbersome, and I would rather see a solution with
                    some relation to the physical state of the device. A more straightforward
                    protocol could compromise with four characters using only digits. A flag for the
                    event, a fret number, and a strum string number.
                </Paragraph>
                <Figure
                    image={protocolImg}
                    size="md"
                    bgColor="white"
                    alt="Communication Protocol"
                    caption="Communication Protocol"
                />
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Debounce Handling
                </Heading>
                <Paragraph>
                    The physical action of pushing a button might require a half-second or so, so we
                    tend to think in those terms. On the other hand, a digital circuit can react to
                    a million of events in the same time frame.
                    <InlineReference reference={references[1]} />
                    Momentary tactile switches are not guaranteed to be immune to physical bouncing
                    and may trigger unsolicited actions from the controller. Furthermore, our device
                    has two types of inputs with directly opposing behaviour.
                    <br />
                    <strong className="bold">Fret Buttons </strong> From the traditional
                    perspective, inputs register events when pressed, just like our fret switches.
                    When activation happens, we assume that state changes are intentional after a
                    particular interval, typically ~50-100ms.
                    <br />
                    <strong className="bold">Strum Switches</strong> Unlike frets, strum switches
                    are activated after strings are put under pressure and released. We may also
                    expect extra noise, as our switches use strings, levers and springs that may
                    oscillate. After the first release, we measure the interval of state changes and
                    register if the last change happened after the debounce time allowance.
                </Paragraph>
                <Figure
                    image={debounceImg}
                    size="md"
                    bgColor="white"
                    alt="Debounce"
                    caption="Debounce"
                />
            </Section>
            <Section>
                <Heading as="h3" className="riffmaster">
                    Sending an Event Message
                </Heading>
                <Paragraph>
                    Now that we have our communication protocol and are aware of the debounce
                    issues, we can send a message from our device through keyboard presses. First,
                    we must initialise a debounce array for strums and a 2D array for frets and
                    measure time with the millis function. Then we traverse both the fret and strum
                    states separately, and any change detected outside the debounce timing will send
                    a four-digit keyboard sequence with the event, fret and strum information using
                    the standard Keyboard library.
                </Paragraph>
                <Code
                    fileName="controller.ino"
                    language="arduino"
                    content={RiffMasterCode.messaging}
                />
            </Section>
            <Section>
                <Heading as="h2" className="riffmaster">
                    Head Stock
                </Heading>
                <Paragraph>
                    Although users can interact with the fret by buttons and use chord patterns on
                    the left-hand side, controls may not feel authentic enough. After testing the
                    device for more complex chords and finger patterns, I came to the conclusion
                    that finding the exact locations of fret positions is more problematic, even
                    after equipping my buttons with button caps. Therefore, setting up our
                    instrument with strings would hopefully help guide the user's hand naturally as
                    guitar strings do. To set up the six strings on the fretboard, we have to create
                    a headstock, which provides fixed positions to attach strings as guidelines. The
                    headstock unit is an optional accessory and must be attachable/detachable to the
                    neck.
                </Paragraph>
                <Figure
                    image={headStockDesignImg}
                    size="md"
                    bgColor="white"
                    alt="Head Stock Design"
                    caption="Head Stock Design"
                />
                <Paragraph>
                    Now that we have our headstock, we can set up our strings. Depending on the type
                    of button caps used, modifications may be needed; the caps I ordered made the
                    strings slip off from their place when pressed, so I grooved all 120
                    individually.
                </Paragraph>
                <Figure
                    image={headStockBackImg}
                    size="md"
                    bgColor="white"
                    alt="Head Stock from the Back"
                    caption="Head Stock from the Back"
                />
                <Figure
                    image={headStockFrontImg}
                    size="md"
                    bgColor="white"
                    alt="Head Stock from the Front"
                    caption="Head Stock from the Front"
                />
                <Paragraph>
                    Lastly, similar to our fret design at the beginning of this post, we may create
                    a saddle to hold our string in place.
                </Paragraph>
                <Figure image={saddleImg} size="md" bgColor="white" alt="Saddle" caption="Saddle" />
                <Paragraph>
                    Now that our guitar console is up and running, we are ready to develop our own
                    guitar application. You can read my article about how to build your own guitar
                    hero game prototype by clicking the link below.
                    <br />
                    <Link className="inline" to={Paths.Client.Portfolio.Article.SoundsWithHowler}>
                        How to build your guitar console application.
                    </Link>
                </Paragraph>
            </Section>
        </Article>
    )
}
