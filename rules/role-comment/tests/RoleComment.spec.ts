import { Rules } from '../RoleComment.rules'
import { ruleTester, typescriptRuleTester } from '../../config'

ruleTester.run('role-comment', Rules.Eslint.RoleComment9, {
    valid: [
        {
            name: 'should accept a jsdoc above the component',
            filename: 'src/app/Blog/Blog.tsx',
            code: '/** The blog screen. @example <Blog /> */\nexport const Blog = () => null',
        },
        {
            name: 'should accept a simple comment on an optional role',
            filename: 'src/app/Blog/Blog.options.ts',
            code: '// The choices.\nexport const BlogOptions = {}',
        },
        {
            name: 'should accept an optional role that carries nothing',
            filename: 'src/app/Blog/Blog.constants.ts',
            code: 'export const BlogConstants = {}',
        },
        {
            name: 'should accept a schema declaration left undocumented',
            filename: 'src/app/Blog/Blog.schema.ts',
            code: 'const schema = null\nconst resolver = null\n\nexport const BlogSchema = { schema, resolver }',
        },
        {
            name: 'should accept a router declaration left undocumented',
            filename: 'src/app/Blog/Blog.router.ts',
            code: 'export const BlogRouter = express.Router()',
        },
        {
            name: 'should accept a model declaration left undocumented',
            filename: 'server/app/Blog/Blog.model.ts',
            code: "export const BlogModel = mongoose.model('Blog', new mongoose.Schema({}))",
        },
        {
            name: 'should accept a controller whose every handler carries a line',
            filename: 'server/app/Blog/Blog.controller.ts',
            code: '// Lists the posts.\nconst handleList = (_req, res) => res\n\n// Creates a post.\nconst handleCreate = (_req, res) => res\n\nexport const BlogController = { handleList, handleCreate }',
        },
        {
            name: 'should accept a folded helper documented where it sits',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: 'export const BlogUtils = {\n    /** Maps the item. */\n    mapItem: (item) => item,\n}',
        },
        {
            name: 'should accept a defaults role whose keys carry simple comments',
            filename: 'src/app/Blog/Blog.defaults.ts',
            code: "export const BlogDefaults = {\n    // The starting filter.\n    filter: 'all',\n}",
        },
        {
            name: 'should accept a trailing comment, which belongs to the line it ends',
            filename: 'src/app/Blog/Blog.options.ts',
            code: 'export const BlogOptions = {} // the choices',
        },
        {
            name: 'should accept a directive comment, however it is spaced',
            filename: 'src/app/Blog/Blog.options.ts',
            code: '/* eslint-disable no-console */\n\nexport const BlogOptions = {}',
        },
        {
            name: 'should accept a comment above each declaration a members role holds',
            filename: 'src/app/Blog/Blog.queries.ts',
            code: '/** What the read fetches. */\nconst useGet = () => null\n\n/** What the write mutates. */\nconst usePost = () => null\n\nexport const BlogQueries = { useGet, usePost }',
        },
        {
            name: 'should accept a role whose only declaration is the export',
            filename: 'src/app/Blog/Blog.config.ts',
            code: 'export const BlogConfig = { columns: [] }',
        },
        {
            name: 'should accept a jsdoc that names what a helper takes and gives back',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: '/** Builds the leaf. @param name - the dotted name. @returns the last part. */\nconst buildLeaf = (name) => {\n    return name.split(".").pop()\n}\n\nexport const BlogUtils = { buildLeaf }',
        },
        {
            name: 'should accept a declaration whose callback returns, and which itself returns nothing',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: '/** Updates the store. @param key - the key to update. */\nconst updateStore = (key) =>\n    void Store.update(key, (prev) => {\n        if (!prev) return {}\n        return prev\n    })\n\nexport const BlogUtils = { updateStore }',
        },
        {
            name: 'should accept a declaration whose callback throws',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: '/** Runs the job. @param job - the job to run. */\nconst runJob = (job) =>\n    job.run(() => {\n        throw new Error("boom")\n    })\n\nexport const BlogUtils = { runJob }',
        },
        {
            name: 'should accept a primary file that declares a class, which shows no example',
            filename: 'src/app/Blog/Blog.ts',
            code: '/** The blog routes. */\nexport class Blog {}',
        },
        {
            name: 'should accept a primary file that declares a value, which shows no example',
            filename: 'src/app/Blog/Blog.ts',
            code: '/** The blog routes. */\nexport const Blog = { routes: [] }',
        },
        {
            name: 'should leave a role the table marks none alone',
            filename: 'src/app/Blog/Blog.types.ts',
            code: 'export const Anything = 1',
        },
        {
            name: 'should leave a file that names no role alone',
            filename: 'src/main.ts',
            code: 'const anything = 1',
        },
        {
            name: 'should leave a spec chain alone',
            filename: 'src/app/Blog/Blog.queries.spec.utils.tsx',
            code: 'const wrap = () => null',
        },
    ],
    invalid: [
        {
            name: 'should throw where a required role carries no comment',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'export const Blog = () => null',
            errors: [{ messageId: 'missing' }],
        },
        {
            name: 'should throw where a jsdoc role carries a line comment',
            filename: 'src/app/Blog/Blog.tsx',
            code: '// The blog screen.\nexport const Blog = () => null',
            errors: [{ messageId: 'wrongKind' }],
        },
        {
            name: 'should throw where a simple role carries a jsdoc',
            filename: 'src/app/Blog/Blog.options.ts',
            code: '/** The choices. */\nexport const BlogOptions = {}',
            errors: [{ messageId: 'wrongKind' }],
        },
        {
            name: 'should throw where a blank line detaches the comment',
            filename: 'src/app/Blog/Blog.tsx',
            code: '/** The blog screen. */\n\nexport const Blog = () => null',
            errors: [{ messageId: 'detached' }],
        },
        {
            name: 'should throw for a declaration a members role leaves bare',
            filename: 'src/app/Blog/Blog.queries.ts',
            code: '/** What the read fetches. */\nconst useGet = () => null\nconst usePost = () => null\n\nexport const BlogQueries = { useGet, usePost }',
            errors: [{ messageId: 'missing' }],
        },
        {
            name: 'should throw for a declaration carrying a line comment where a jsdoc is expected',
            filename: 'src/app/Blog/Blog.schema.ts',
            code: '// What is validated.\nconst schema = null\n\n/** How it binds. */\nconst resolver = null\n\nexport const BlogSchema = { schema, resolver }',
            errors: [{ messageId: 'wrongKind' }],
        },
        {
            name: 'should throw where a jsdoc names no parameter',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: '/** Builds the leaf. */\nconst buildLeaf = (name) => name\n\nexport const BlogUtils = { buildLeaf }',
            errors: [{ messageId: 'param' }],
        },
        {
            name: 'should throw where a value comes back and no returns is given',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: '/** Builds the leaf. @param name - the dotted name. */\nconst buildLeaf = (name) => {\n    return name.split(".").pop()\n}\n\nexport const BlogUtils = { buildLeaf }',
            errors: [{ messageId: 'returns' }],
        },
        {
            name: 'should throw where a component shows no example',
            filename: 'src/app/Blog/Blog.tsx',
            code: '/** The blog screen. */\nexport const Blog = () => <div />',
            errors: [{ messageId: 'example' }],
        },
        {
            name: 'should throw where a value comes back from its own conditional',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: '/** Picks the theme. */\nconst getTheme = () => {\n    if (window.dark) return "dark"\n    return "light"\n}\n\nexport const BlogUtils = { getTheme }',
            errors: [{ messageId: 'returns' }],
        },
        {
            name: 'should throw where the body throws and the jsdoc is silent',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: '/** Stops the run. */\nconst stopRun = () => {\n    throw new Error("stop")\n}\n\nexport const BlogUtils = { stopRun }',
            errors: [{ messageId: 'throws' }],
        },
        {
            name: 'should throw where a context states no default',
            filename: 'src/app/Blog/Blog.context.ts',
            code: '/** The blog context. */\nexport const BlogContext = CreateContext("Blog", {})',
            errors: [{ messageId: 'default' }],
        },
        {
            name: 'should throw where a comment above the export a members role names',
            filename: 'src/app/Blog/Blog.queries.ts',
            code: '/** What useGet fetches. */\nconst useGet = () => null\n\n// The hooks.\nexport const BlogQueries = { useGet }',
            errors: [{ messageId: 'export' }],
        },
        {
            name: 'should throw for a controller handler left bare',
            filename: 'server/app/Blog/Blog.controller.ts',
            code: '// Lists the posts.\nconst handleList = (_req, res) => res\nconst handleCreate = (_req, res) => res\n\nexport const BlogController = { handleList, handleCreate }',
            errors: [{ messageId: 'missing' }],
        },
        {
            name: 'should throw where a comment sits above the collection a controller names',
            filename: 'server/app/Blog/Blog.controller.ts',
            code: '// Lists the posts.\nconst handleList = (_req, res) => res\n\n// The boundary.\nexport const BlogController = { handleList }',
            errors: [{ messageId: 'export' }],
        },
        {
            name: 'should throw for a folded helper left bare',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: 'export const BlogUtils = {\n    /** Maps the item. */\n    mapItem: (item) => item,\n    wrapItem: (item) => item,\n}',
            errors: [{ messageId: 'missing' }],
        },
        {
            name: 'should throw for a file header above the imports',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: "// Helpers for the blog.\nimport { a } from './a'\n\n/** Builds the name. @param name - the name. */\nconst buildName = (name) => name\n\nexport const BlogUtils = { buildName }",
            errors: [{ messageId: 'stray' }],
        },
        {
            name: 'should throw for a comment that floats between imports',
            filename: 'src/app/Blog/Blog.options.ts',
            code: "import { a } from './a'\n\n// floating\n\nimport { b } from './b'\n\nexport const BlogOptions = {}",
            errors: [{ messageId: 'stray' }],
        },
        {
            name: 'should throw for a comment left after the last statement',
            filename: 'src/app/Blog/Blog.options.ts',
            code: 'export const BlogOptions = {}\n\n// a note nobody asked for',
            errors: [{ messageId: 'stray' }],
        },
    ],
})

typescriptRuleTester.run('role-comment with types', Rules.Eslint.RoleComment9, {
    valid: [
        {
            name: 'should accept a jsdoc above a component whose props are typed',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'type BlogProps = { path: string }\n\n/** The blog screen. @param props - the path. @example <Blog /> */\nexport const Blog = ({ path }: BlogProps) => path',
        },
    ],
    invalid: [
        {
            name: 'should throw where the comment sits above the props type instead',
            filename: 'src/app/Blog/Blog.tsx',
            code: '/** The blog screen. */\ntype BlogProps = { path: string }\n\nexport const Blog = ({ path }: BlogProps) => path',
            errors: [{ messageId: 'missing' }],
        },
        {
            name: 'should throw where a destructured parameter goes unnamed',
            filename: 'src/app/Blog/Blog.tsx',
            code: 'type BlogProps = { path: string }\n\n/** The blog screen. @example <Blog /> */\nexport const Blog = ({ path }: BlogProps) => path',
            errors: [{ messageId: 'param', data: { expected: 'Blog', name: 'props' } }],
        },
        {
            name: 'should throw where a generic names no template',
            filename: 'src/app/Blog/Blog.utils.ts',
            code: '/** Maps the item. @param item - the item. */\nconst mapItem = <T>(item: T) => item\n\nexport const BlogUtils = { mapItem }',
            errors: [{ messageId: 'template' }],
        },
    ],
})
