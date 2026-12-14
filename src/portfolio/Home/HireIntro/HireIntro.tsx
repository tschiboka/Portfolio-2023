/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import cv from '@portfolio/assets/home/Tivadar_Debnar_CV_2023.pdf'
import { BiMessageDots } from 'react-icons/bi'
import { FiDownload } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { Paths } from '@common-utils'
import { Button, Heading, Paragraph, Table, Stack } from '@common-ux'
import { HireIntroColumns } from './HireIntro.columns'
import { HireIntroData } from './HireIntro.data'
import './HireIntro.scss'

/**
 * The home page's pitch: what he is available for, and how to reach him.
 *
 * @example
 * <HireIntro />
 */
export const HireIntro = () => (
    <>
        <Paragraph className="delay-0 anim-fade-from-left">
            I'm a software engineer focused on building reliable, maintainable frontend systems with
            TypeScript and React. I care less about chasing technologies and more about how software
            holds up over time — structure, clarity, testing, and the ability for teams to evolve a
            codebase without friction.
        </Paragraph>
        <Heading as="h2">I'm all about Web</Heading>
        <Paragraph className="delay-2 anim-fade-from-right">
            My background combines early self-directed learning with formal education in computing,
            followed by several years of professional experience working on production systems. This
            mix has shaped how I approach problems: I tend to think in terms of systems and
            long-term maintainability rather than isolated features.
        </Paragraph>
        <Paragraph className="delay-3 anim-fade-from-left">
            I’ve spent a large part of my recent work focusing on frontend architecture,
            TypeScript-heavy codebases, and testing strategies (Jest, React Testing Library, MSW).
            I’m particularly interested in reducing complexity over time through better
            abstractions, clearer boundaries, and more predictable engineering patterns.
        </Paragraph>
        <Paragraph className="delay-2 anim-fade-from-right">
            Outside of day-to-day delivery, I still actively explore system design, developer
            tooling, and frontend architecture, but this is driven by professional depth rather than
            early-stage learning.
        </Paragraph>
        <Heading as="h2">Skills</Heading>
        <Table
            data={HireIntroData.skills}
            columns={HireIntroColumns}
            ariaLabel="Skills and technologies"
        />
        <Heading as="h2">Continuous development</Heading>
        <Paragraph>
            I continuously refine my skills through real-world engineering work and focused
            exploration of areas such as frontend architecture, TypeScript patterns, testing
            strategies, and system design.
        </Paragraph>
        <Paragraph>
            My current focus is on building maintainable, scalable frontend systems using React and
            TypeScript, with strong emphasis on testing, code quality, and long-term
            maintainability.
        </Paragraph>
        <hr />
        <Stack.Vertical gap="16" className="button-wrapper" justify="center" align="center">
            <Button as={Link} to={Paths.Client.Portfolio.Contact}>
                Contact Tivadar <BiMessageDots />
            </Button>
            <Button as="a" href={cv} download variant="secondary">
                Download my CV <FiDownload />
            </Button>
        </Stack.Vertical>
    </>
)
