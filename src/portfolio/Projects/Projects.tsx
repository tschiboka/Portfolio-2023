import { useState } from 'react'
import { BsSliders2 } from 'react-icons/bs'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { Heading, Paragraph, Main, Section } from '@common-ux'
import { isEmpty } from '@common-utils'
import { Screen } from '@shared-components/Screen/Screen'
import { ProjectsDefaults } from './Projects.defaults'
import { ProjectsSelectors } from './Projects.selectors'
import { ProjectCard } from './ProjectCard'
import { ProjectFilter } from './ProjectFilter'

type ProjectsProps = {
    pageName: string
    path: string
}

/**
 * The projects index: every project, filtered by language and by kind.
 *
 * @param props - the page's name and path, which the screen shell takes.
 * @example
 * <Projects pageName="Projects" path="/projects" />
 */
export const Projects = ({ pageName, path }: ProjectsProps) => {
    const [selectedLanguages, setSelectedLanguages] = useState<Set<string>>(new Set())
    const [selectedFilter, setSelectedFilter] = useState<string>(ProjectsDefaults.defaultFilter)

    const allProjects = ProjectsSelectors.getProjects()
    const filteredProjectsByLanguage = isEmpty(selectedLanguages)
        ? allProjects
        : allProjects.filter((project) =>
              project.badges.some((badge) => selectedLanguages.has(badge)),
          )

    const filteredProjects = ProjectsSelectors.filterProjects(
        selectedFilter,
        filteredProjectsByLanguage,
    )

    const handleToggle = (language: string) =>
        setSelectedLanguages((prev) => {
            const next = new Set(prev)
            if (next.has(language)) next.delete(language)
            else next.add(language)
            return next
        })

    const handleFilter = (by: string) => setSelectedFilter(by)

    const handleClearFilters = () => {
        setSelectedLanguages(new Set())
        setSelectedFilter(ProjectsDefaults.defaultFilter)
    }

    return (
        <Screen
            title="tschiboka | Projects"
            path={path}
            variant="portfolio"
            pageName={pageName}
            sideMenu={<PageSideMenu />}
        >
            <Main>
                <Heading as="h1">Projects</Heading>
                <Paragraph>
                    This page is a mix of personal and academic projects — really just a space where
                    I build, experiment, and share what I’ve learned along the way. Some projects
                    are polished, others are messy, and a few I still use today. They range from
                    frontend and full-stack apps to UI experiments and browser-based systems, mostly
                    built with TypeScript, React, Node.js, and modern frontend tooling.
                </Paragraph>
                <Section
                    title={`Filter Projects | ${filteredProjects.length} of ${allProjects.length}`}
                    expandable
                    defaultOpen={false}
                    icon={<BsSliders2 />}
                >
                    <ProjectFilter
                        selectedLanguages={selectedLanguages}
                        onToggle={handleToggle}
                        onFilter={handleFilter}
                        onClear={handleClearFilters}
                        totalCount={allProjects.length}
                        filteredCount={filteredProjects.length}
                        selectedFilter={selectedFilter}
                    />
                </Section>
                {filteredProjects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </Main>
        </Screen>
    )
}
