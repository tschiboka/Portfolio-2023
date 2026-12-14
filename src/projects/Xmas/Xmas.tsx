import Reindeer from '@projects/assets/xmas/reindeer.png'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Paths } from '@common-utils'
import { Form, Heading, LoadingIndicator, Main, Paragraph, Spacer } from '@common-ux'
import { Session } from '@shared-context'
import { Screen } from '@shared-components/Screen/Screen'
import { CandlePanel, MessageWall, XmasFormCanvas, YourMessages } from './components'
import { XmasQueries } from './Xmas.queries'
import { XmasSchema } from './Xmas.schema'
import { XmasFormData } from './Xmas.types'
import { XmasTransformers } from './Xmas.transformers'
import { LogoutHooks } from '../../app'
import './Xmas.styles.scss'

/**
 * The advent page: the candles, the wall of messages, and the form that adds one.
 *
 * @param props - the page the router rendered.
 * @example
 * <Xmas />
 */
export const Xmas = () => {
    const { user } = Session.useContext().session || {}

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: user?.userName || '',
            message: '',
        },
        resolver: XmasSchema.resolver,
        mode: 'onSubmit',
    })

    useEffect(() => reset({ name: user?.userName || '' }), [user, reset])

    const { data: ping, ...pingResponse } = XmasQueries.PagePing.useGet()
    const { mutate: submitMessage, ...submitMessageResponse } = XmasQueries.Messages.usePost({
        onSuccess: () => reset(),
    })
    const { data: messages } = XmasQueries.Messages.useGet({ userId: user?.id })

    const logout = LogoutHooks.useLogout()
    const submitHandler = (data: XmasFormData) =>
        user ? submitMessage(XmasTransformers.Post(data, user)) : logout()

    const pagePingStatus =
        (pingResponse.isLoading && 'LOADING...') ||
        (pingResponse.error && `ERROR: ${pingResponse.error.message}`) ||
        (pingResponse.isSuccess && ping?.data?.data?.message) ||
        ''

    // Trigger canvas resize when form size changes due to error/success messages
    useEffect(() => {
        // Small delay to ensure DOM has updated before resize
        const timer = setTimeout(() => window.dispatchEvent(new Event('resize')), 100)

        return () => clearTimeout(timer)
    }, [
        errors,
        submitMessageResponse.isError,
        submitMessageResponse.isSuccess,
        submitMessageResponse.error,
    ])

    return (
        <Screen
            title="tschiboka | Xmas 2025"
            path={Paths.Client.Projects.Xmas}
            loginRequired
            className="Xmas"
            variant="app"
            pageName="Xmas"
            footerProps={{
                info: <Paragraph>Page ping message: {pagePingStatus}</Paragraph>,
            }}
        >
            <Main>
                <img className="reindeer-image" src={Reindeer} alt="Reindeer Image" />
                <XmasFormCanvas lightCount={30} lightSize={6}>
                    <Form onSubmit={handleSubmit(submitHandler)}>
                        <Form.Fieldset>
                            <Form.Label for="name">Name</Form.Label>
                            <Form.Input name="name" control={control} type="text" />
                        </Form.Fieldset>
                        <Form.Fieldset>
                            <Form.Label for="message">Message</Form.Label>
                            <Form.Input name="message" control={control} type="text" />
                        </Form.Fieldset>
                        <LoadingIndicator show={submitMessageResponse.isPending} />
                        {submitMessageResponse.isError && (
                            <Paragraph className="submit-error-message">
                                {submitMessageResponse.error?.message}
                            </Paragraph>
                        )}
                        {submitMessageResponse.isSuccess && (
                            <Paragraph className="submit-success-message">
                                Successful submission
                            </Paragraph>
                        )}
                        <div className="button-box">
                            <Form.Button type="submit">Submit</Form.Button>
                        </div>
                    </Form>
                </XmasFormCanvas>
                <Spacer size="48" />
                <Heading as="h2">Candles</Heading>
                <CandlePanel />
                <Paragraph>Click on a candle to mess up my candle settings.</Paragraph>
                <MessageWall messages={messages?.data.data} />
                <YourMessages messages={messages?.data.data} />
            </Main>
        </Screen>
    )
}
