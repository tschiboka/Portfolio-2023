import { Message } from '../VerbFirstName.constants'
import { Rules } from '../VerbFirstName.rules'
import { ruleTester, typescriptRuleTester } from '../../config'

ruleTester.run('verb-first-name', Rules.Eslint.VerbFirstName9, {
    valid: [
        {
            name: 'should accept a name that opens with a verb',
            code: "const buildLoginPath = () => '/login'",
        },
        {
            name: 'should accept a name that opens with the conversion prefix to',
            code: 'const toUser = (input) => input',
        },
        {
            name: 'should accept a name that opens with the conversion prefix from',
            code: 'const fromDay = (day) => day',
        },
        {
            name: 'should accept an acronym after the verb, which closes the first word',
            code: 'const getURL = (id) => id',
        },
        {
            name: 'should accept a PascalCase name, which this rule does not own',
            code: 'const Home = () => null',
        },
        {
            name: 'should accept a predicate name, which opens with is',
            code: 'const isActive = () => true',
        },
        {
            name: 'should accept a predicate name, which opens with has',
            code: 'const hasExpiredReason = () => true',
        },
        {
            name: 'should accept a handler marker, which names what the function answers',
            code: 'const onSave = () => 1',
        },
        {
            name: 'should accept a plural verb, which the rule folds back to its stem',
            code: 'const startsAFunction = () => true',
        },
        {
            name: 'should accept a bare verb as the whole name',
            code: 'const authenticate = (request) => request',
        },
        {
            name: 'should accept the newer guard verb on its own',
            code: 'const authorise = (request) => request',
        },
        {
            name: 'should accept an exempt name, which no verb improves',
            code: 'const schema = (options) => options',
        },
        {
            name: 'should accept a declarator that does not bind a function',
            code: 'const loginPath = 1',
        },
        {
            name: 'should accept a destructuring declarator, which binds no single name',
            code: 'const { auth } = AuthMiddleware',
        },
        {
            name: 'should accept a binding declared with let rather than const',
            code: 'let mark = () => 1',
        },
        {
            name: 'should accept a binding declared with var rather than const',
            code: 'var poll = () => 1',
        },
        {
            name: 'should accept a function declaration, which this rule does not visit',
            code: 'function login() {}',
        },
        {
            name: 'should accept an all-uppercase name, which reads as PascalCase',
            code: "const URL = () => ''",
        },
        {
            name: 'should accept a property keyed with a verb',
            code: 'const Api = { getVersion: () => 1 }',
        },
        {
            name: 'should accept a PascalCase property key, which this rule does not own',
            code: 'const Api = { GetVersion: () => 1 }',
        },
        {
            name: 'should accept a getter, whose key names the property rather than a function',
            code: 'const Api = { get version() { return 1 } }',
        },
        {
            name: 'should accept a computed key, which binds no name',
            code: 'const Api = { [version]: () => 1 }',
        },
        {
            name: 'should accept a keyed function inside a PascalCase accessor',
            code: 'class Button { get Get() { return { isDisabled: () => true } } }',
        },
        {
            name: 'should accept an exempt qualifier on the company render wrapper',
            code: 'const customRender = (ui) => ui',
        },
        {
            name: 'should accept the verbs the list gained',
            code: 'const count = () => 1, refresh = () => 2',
        },
        {
            name: 'should accept the kind names the exemption covers',
            code: 'const helpers = { predicate: (a) => a, fn: (a) => a, func: (a) => a }',
        },
        {
            name: 'should accept a keyed function under a PascalCase declarator',
            code: 'const ApiMessage = { ok: () => "OK" }',
        },
        {
            name: 'should accept a method on a PascalCase class',
            code: 'class RequestBuilder { put() { return 1 } }',
        },
    ],
    invalid: [
        {
            name: 'should throw for a name that opens with a noun',
            code: "const loginPath = () => '/login'",
            errors: [{ message: `${Message} \`loginPath\` opens with \`login\`.` }],
        },
        {
            name: 'should throw for a bare auth guard',
            code: 'const auth = (req) => req',
            errors: [{ message: `${Message} \`auth\` opens with \`auth\`.` }],
        },
        {
            name: 'should throw for a bare admin guard',
            code: 'const admin = (req) => req',
            errors: [{ message: `${Message} \`admin\` opens with \`admin\`.` }],
        },
        {
            name: 'should throw for a function expression',
            code: 'const helper = function () {}',
            errors: [{ message: `${Message} \`helper\` opens with \`helper\`.` }],
        },
        {
            name: 'should throw for the second declarator of a statement',
            code: "const a = 1, loginPath = () => '/'",
            errors: [{ message: `${Message} \`loginPath\` opens with \`login\`.` }],
        },
        {
            name: 'should throw for a declarator nested inside a function body',
            code: "const wrap = () => { const loginPath = () => '/'; return loginPath }",
            errors: [{ message: `${Message} \`loginPath\` opens with \`login\`.` }],
        },
        {
            name: 'should throw for a name whose first word only looks like a verb',
            code: 'const getters = () => 1',
            errors: [{ message: `${Message} \`getters\` opens with \`getters\`.` }],
        },
        {
            name: 'should throw for a name that opens with a word the list lacks',
            code: 'const sessionToken = () => 1',
            errors: [{ message: `${Message} \`sessionToken\` opens with \`session\`.` }],
        },
        {
            name: 'should throw for the compound guard name the cron route used',
            code: 'const cronOrAdmin = () => 1',
            errors: [{ message: `${Message} \`cronOrAdmin\` opens with \`cron\`.` }],
        },
        {
            name: 'should throw for a property keyed with a noun',
            code: 'const api = { version: () => 1 }',
            errors: [{ message: `${Message} \`version\` opens with \`version\`.` }],
        },
        {
            name: 'should throw for a shorthand method keyed with a noun',
            code: 'const api = { version() { return 1 } }',
            errors: [{ message: `${Message} \`version\` opens with \`version\`.` }],
        },
        {
            name: 'should throw for a keyed function inside a returned object',
            code: 'const build = () => ({ version: () => 1 })',
            errors: [{ message: `${Message} \`version\` opens with \`version\`.` }],
        },
    ],
})

typescriptRuleTester.run('verb-first-name with types', Rules.Eslint.VerbFirstName9, {
    valid: [
        {
            name: 'should accept a verb on an annotated arrow',
            code: "const buildLoginPath = (): string => '/login'",
        },
        {
            name: 'should accept an arrow wrapped in a type assertion, which this rule misses',
            code: "const loginPath = (() => '/') as string",
        },
    ],
    invalid: [
        {
            name: 'should throw for a noun on an annotated arrow',
            code: "const loginPath = (): string => '/login'",
            errors: [{ message: `${Message} \`loginPath\` opens with \`login\`.` }],
        },
    ],
})
