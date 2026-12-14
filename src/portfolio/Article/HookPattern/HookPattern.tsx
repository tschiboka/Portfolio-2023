/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import CoverImg from '@portfolio/assets/blog/hook_pattern/cover.png'
import ErrorImg from '@portfolio/assets/blog/hook_pattern/error_message.png'
import { useState, useEffect, useRef } from 'react'
import { Figure } from '@shared-components/Figure'
import { AppHooks } from '@shared-context'
import { Button, Code, CodeText, Heading, Paragraph, Section, Stack, Typography } from '@common-ux'
import { HookPatternCode } from './HookPattern.code'
import { Article } from '../Article'
import { InlineReference } from '../components/InlineReference'
import { getReferenceList } from '../References.data'

type HookPatternProps = {
    pageName: string
    path: string
}

/**
 * The custom hook pattern article: the context, the provider and the hook that reads them.
 *
 * @param props - the page's name and path, which the article shell takes.
 * @example
 * <HookPattern pageName="Hook Pattern" path={path} />
 */
export const HookPattern = ({ pageName, path }: HookPatternProps) => {
    const references = getReferenceList(path)
    const [value, setValue] = useState<boolean>()

    console.log('******************************')
    useEffect(() => console.log('1. Mount'), [])
    useEffect(() => console.log('2. Mount and every state change'))
    useEffect(() => console.log('3. Value changes'), [value])
    useEffect(() => console.log('4. Before unmount'))
    useEffect(() => () => console.log('5. Update or Unmount'), [value])

    const count = useRef(0)
    useEffect(() => console.log('Counter: ', count))

    const { themeMode, setThemeMode } = AppHooks.useContext()

    return (
        <Article pageName={pageName} path={path} title="Hook Pattern">
            <Section>
                <Heading as="h1">React Custom Hook Pattern</Heading>
                <Figure
                    image={CoverImg}
                    className="image--med bg--white"
                    alt="Ship on rough see"
                    zoomAllowed={false}
                />
                <Paragraph>
                    Have you ever encountered the following error message: “Uncaught error: React
                    components can only be called inside the body of a function component”? If your
                    answer is yes, and wondered what the underlying issue that causes it, then this
                    article is for you. I will discuss some React hooks fundamentals, the the
                    sequence of how React hooks are called, and finally a React hook pattern that
                    addresses this common error message.
                </Paragraph>
                <Paragraph>
                    If you are new to the functional React style and have primarily used classes in
                    your React application, hooks can manage component state and lifecycle in
                    classless function components, as functions lack these features. In class
                    components, setState is used for state management, while function components may
                    use built-in or custom hooks to handle dynamic components, lifecycle, and DOM
                    access. Hooks can generally provide a more declarative approach for sharing
                    stateful logic without altering the component hierarchy. React core includes
                    three built-in hooks—useState, useEffect, and useContext—along with seven
                    additional hooks. The most important ones are useState, useEffect, useContext,
                    and useRef. By convention, hook names are prefixed with the word "use", and for
                    consistency its recomended to maintain this convention.
                </Paragraph>
            </Section>
            <Section>
                <Heading as="h2">Fundamental Hooks</Heading>
                <Paragraph>
                    One of the leading problem with classes is that sharing stateful logic with
                    multiple nested components required a treelike structure of data management,
                    which could get particularly complex fairly easily. Hooks simplify state
                    creation and access and modification drastically, without creating your
                    component a state object. The useState function accepts an optional parameter
                    for setting default values and returns a state and a mutator, and using an array
                    we can destructure and reference them in our components.
                </Paragraph>
                <Code
                    fileName="stateHook.tsx"
                    language="typeScript"
                    content={HookPatternCode.useState}
                />
                <Paragraph>
                    The useEffect hook enables us to implement logic for all component lifecycles -
                    such as mount, update, and unmount - within a single function. useEffect takes a
                    function and an optional dependency array. Without dependencies, useEffect runs
                    on mount and every time stateful data is modified in the component. However, if
                    we want the effect to trigger only when certain dependencies change, we provide
                    the optional dependency array. An empty dependency array causes the hook to run
                    only once, during mounting. Additionally, we can listen to state changes and
                    update the component by including relevant state values in the dependency array.
                    Finally, we can use a tear-down function by returning a function from the hook,
                    which runs before the component unmounts. Open the console{' '}
                    <CodeText>F12</CodeText> for Win or <CodeText>Cmd+F12</CodeText> and press the
                    button to see the function logged on the dev tool.
                </Paragraph>
                <Code
                    fileName="effectHook.tsx"
                    language="typeScript"
                    content={HookPatternCode.useEffect}
                />
                <Stack.Horizontal gap="12" justify="center" align="center">
                    <Button className="button" onClick={() => setValue(!value)}>
                        Change value
                    </Button>
                </Stack.Horizontal>
                <br />
                <Paragraph>
                    The useContext hook allows you to work with the React context API. Context helps
                    you share data between components without passing them through properties the
                    component chain, also called props drilling. Note, that only data that does not
                    need to be updated often should be placed on React context, like theme, UI state
                    or shared global state for a group of components, and is not designed to be an
                    application state management tool. First create a context and a context provider
                    that accepts React Nodes as its children, then wrap the context provider around
                    the component tree you want to share context with. Beware that the context must
                    be only accessed within the context provider!
                </Paragraph>
                <Code
                    fileName="contextHook.tsx"
                    language="typeScript"
                    content={HookPatternCode.useContext}
                />
                <Stack.Horizontal gap="12" justify="center" align="center">
                    <Button
                        className="button"
                        onClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
                    >
                        Change theme context {themeMode === 'dark' ? 'light' : 'dark'}
                    </Button>
                </Stack.Horizontal>
                <br />
                <Paragraph>
                    The useRef hook is used to create a mutable reference that persists across
                    renders. Unlike useState, the value returned by useRef does not trigger
                    re-renders when it changes. It's commonly used to access or store references to
                    DOM elements or other values that need to persist between renders.
                </Paragraph>
                <Code
                    fileName="refHook.tsx"
                    language="typeScript"
                    content={HookPatternCode.useRef}
                />
                <Stack.Horizontal gap="12" justify="center" align="center">
                    <Button onClick={() => count.current++}>Increment count reference</Button>
                </Stack.Horizontal>
                <br />
                <Paragraph>Check your dev tools to see the result.</Paragraph>
                <Paragraph>
                    Other notable built-in hooks, which are beyond the scope of our discussion,
                    include useReducer. With this hook we can update the state following the Redux
                    pattern, by dispatching actions and reducers with optional payloads to compute
                    the next state. Additionally, there's useMemo, which is employed to cache
                    function call results that may be expensive to compute on each render, and
                    useCallback, used to cache entire functions. In React, functions defined in
                    function components get recreated on every render.
                </Paragraph>
            </Section>
            <Section>
                <Heading as="h2">Custom Hooks</Heading>
                <Paragraph>
                    Building your own hooks lets you extract component logic into reusable
                    functions, that can be applied in multiple components. In your custom hooks you
                    are free to use any number of built-in hooks, such as useState, useEffect or
                    useRef and other custom hooks built by you or third-party APIs. In essence,
                    React hooks are plain JS functions which purpose is to interact with (hook on)
                    the React component state and lifecycle, and they are implemented so that they
                    work correctly only if they are called while a functional component is
                    rendering. So keep in mind that if your function simply calls a hook but doesn't
                    return JSX or doesn't represent a UI element, it's considered a custom hook.
                </Paragraph>
                <Code
                    fileName="customHook.tsx"
                    language="typeScript"
                    content={HookPatternCode.customHook}
                />
                <Heading as="h3">3 Rules of Hooks</Heading>
                <Paragraph>
                    Hooks should only be called{' '}
                    <Typography as="strong">at the top level</Typography> of functional components
                    or custom hooks. They should not be called inside loops, conditions, or nested
                    functions. This ensures that hooks are called in the same order on every render,
                    allowing React to properly maintain the state of each hook between renders.
                </Paragraph>
                <Code
                    fileName="hookRule1.tsx"
                    language="javascript"
                    content={HookPatternCode.hookRule1}
                />
                <Paragraph>
                    Hooks should only be called from{' '}
                    <Typography as="strong">
                        within functional components or custom hooks
                    </Typography>
                    . They should not be called from regular JavaScript functions, event handlers,
                    or asynchronous functions. This ensures that React can properly associate each
                    hook call with the component that owns it.
                </Paragraph>
                <Paragraph>
                    Hooks should always be{' '}
                    <Typography as="strong">called unconditionally</Typography>, meaning that their
                    calls should not be placed inside conditional statements. Instead, you can use
                    conditional logic inside the hook itself if necessary. This ensures that hooks
                    are called consistently on every render, preventing bugs related to missing or
                    incorrect hook calls.
                </Paragraph>
                <Paragraph>
                    But why I cannot use hooks in conditions or loops? Internally hooks are
                    implemented like a queue (React refers to them as memory cells) that rely on
                    persistent call index between re-renders, each representing a node that holds
                    references to the next one. Therefore the order of the hook calls must be
                    guaranteed.
                </Paragraph>
                <Code
                    fileName="hookRule1.tsx"
                    language="javascript"
                    content={HookPatternCode.hookRule2}
                />
                <Paragraph>
                    Loops, conditions and nested function calls cannot guarantee a persistent
                    indexing between rerenders. For instance a condition may skip one of the hook
                    referencing, and React could not directly associate the appropriate indices. If
                    you are interested in further explanation on why hook references are indexed,
                    check out this article:
                    <InlineReference reference={references[0]} />.
                </Paragraph>
            </Section>
            <Section>
                <Heading as="h2">Invalid Hook Call Error</Heading>
                <Paragraph>
                    While using custom hooks are great ways to organise the state and lifecycle of
                    your React components, they may get increasingly complicated to handle as your
                    application grows in size and complexity. Often times what tripped me off is
                    applying to the hook rules that helps maintain the order of hook calls. So to
                    demonstrate it I created a simplified scenario that reproduces the issue I
                    faced. Suppose I have a component that will fetch album data using custom fetch
                    hooks, and display them in a table. Under the album table I placed a button that
                    would trigger another custom fetch hook, which would load comments; however, the
                    comments can only be fetched after the button click as they were highly
                    dependent of the current state of the application.
                </Paragraph>
                <Code
                    fileName="Component.tsx"
                    language="typescript"
                    content={HookPatternCode.exampleComponent}
                />
                <Paragraph>
                    In my custom fetch hooks, I've employed useQuery to facilitate basic data
                    fetching, resulting in an object comprising the query status (loading, error, or
                    success) along with the retrieved data. While going into the specifics of
                    useQuery is irrelevant, rest assured that the focus lies in the hooks' ability
                    to retrieve the album and comment data.
                </Paragraph>
                <Code
                    fileName="Component.hooks.ts"
                    language="typescript"
                    content={HookPatternCode.exampleHooks}
                />
                <Paragraph>
                    Unfortunately, executing this program and pressign the button will inevitably
                    lead to the all-too-familiar error message: Invalid hook call. And rightfully
                    so, as I violated the rules of hooks. Check the Component.tsx above and see if
                    you can spot where things went south.
                </Paragraph>
                <Figure
                    image={ErrorImg}
                    className="image--med bg--white"
                    alt="Error message"
                    zoomAllowed={true}
                />
                <Paragraph>
                    As I wanted to fetch the data no sooner or later than when the button is
                    pressed, I placed the hook in the buttons event handler function.
                </Paragraph>
                <Code
                    fileName="Component.tsx"
                    language="typescript"
                    content={HookPatternCode.errorLine}
                />
            </Section>
            <Section>
                <Heading as="h2">Wrapping and Extracting the Fetch</Heading>
                <Paragraph>
                    Fortunately, there are multiple ways around these kinds of problems, and one of
                    the most intuitive that I found so far came to me when I was pair programming
                    with one of my senior collegue. The solution goes like this: in this scenario
                    useFetchComments hook is only responsible for fetching the comment data. So we
                    should provide a hook that exposes functionality related to comments, including
                    data fetching. This wrapping hook function also can have state and lifecycle
                    events, and you may return those functions from the hook, therefore this
                    solution scales perfectly:
                </Paragraph>
                <Code
                    fileName="Component.hooks.ts"
                    language="typescript"
                    content={HookPatternCode.wrappedHook}
                />
                <Paragraph>
                    And you can use the fetch function in your component by destructing the object
                    returned by the hook.
                </Paragraph>
                <Code
                    fileName="Component.tsx"
                    language="typescript"
                    content={HookPatternCode.fetch}
                />
                <Paragraph>
                    This approach is a common pattern in React development, where you encapsulate
                    complex logic or data-fetching operations within custom hooks to provide a clean
                    and more reusable interface for components. It's a form of modularization that
                    promotes separation of concerns and improves code maintainability.
                    Unfortunately, I could not find the name of this pattern throughout my research,
                    so in case you know what this pattern is called, please don't hesitate to
                    contact me. Happy coding!
                </Paragraph>
            </Section>
        </Article>
    )
}
