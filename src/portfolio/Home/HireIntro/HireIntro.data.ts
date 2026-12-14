import type { Skill } from './HireIntro.types'

export const HireIntroData = {
    skills: [
        {
            area: 'Frontend',
            technology: 'React',
            focus: 'Hooks, state management, component architecture',
        },
        {
            area: 'Frontend',
            technology: 'TypeScript',
            focus: 'Strict typing, generics, advanced patterns',
        },
        { area: 'Frontend', technology: 'JavaScript', focus: 'ES6+, async patterns' },
        { area: 'Frontend', technology: 'HTML & CSS', focus: 'Semantic HTML, responsive design' },
        { area: 'Frontend', technology: 'Sass', focus: 'Legacy / partial usage' },
        { area: 'Backend', technology: 'Node.js', focus: 'Server-side JavaScript' },
        { area: 'Backend', technology: 'C#', focus: 'Foundational' },
        { area: 'Backend', technology: 'Python', focus: 'Foundational' },
        { area: 'Testing', technology: 'Jest', focus: 'Unit & integration testing' },
        { area: 'Testing', technology: 'React Testing Library', focus: 'Component testing' },
        { area: 'Testing', technology: 'MSW', focus: 'API mocking' },
        { area: 'Mobile', technology: 'React Native', focus: 'Cross-platform development' },
        { area: 'Databases', technology: 'MongoDB', focus: 'NoSQL document store' },
    ] satisfies Skill[],
}
