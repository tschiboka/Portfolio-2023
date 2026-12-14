import { useForm } from 'react-hook-form'
import { BaseSyntheticEvent, useState } from 'react'
import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { Form, Heading, LoadingIndicator, Main, Paragraph, Section } from '@common-ux'
import { ClientMessage, Query } from '@common-utils'
import { MessageAcknowledgement } from './MessageAcknowledgement'
import { ContactConstants } from './Contact.constants'
import { ContactFormData } from './Contact.types'
import { ContactSchema } from './Contact.schema'
import { ContactQueries } from './Contact.queries'
import './Contact.scss'

type ContactProps = {
    pageName: string
    path: string
}

/**
 * The contact screen: the form, and the acknowledgement a sent message is answered with.
 *
 * @param props - the page's name and path, which the screen shell takes.
 * @example
 * <Contact pageName="Contact" path="/contact" />
 */
export const Contact = ({ pageName, path }: ContactProps) => {
    const [submitErrorMessage, setSubmitErrorMessage] = useState('')
    const [showMessageAck, setShowMessageAck] = useState(false)

    const { control, handleSubmit } = useForm({
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            message: '',
        },
        resolver: ContactSchema.resolver,
    })

    const sendMessage = ContactQueries.usePost({
        onSuccess: () => {
            setSubmitErrorMessage('')
            setShowMessageAck(true)
        },
        onError: (error) =>
            setSubmitErrorMessage(
                Query.getErrorMessage(error, ClientMessage.Failure.Send('message')),
            ),
    })

    const submitHandler = (data: ContactFormData, event?: BaseSyntheticEvent) => {
        event?.preventDefault()
        sendMessage.mutate(data)
    }

    const isLoading = sendMessage.isPending

    return (
        <Screen
            title="tschiboka | Contact"
            path={path}
            variant="portfolio"
            pageName={pageName}
            sideMenu={<PageSideMenu />}
        >
            {showMessageAck && <MessageAcknowledgement />}
            <Main className="contact">
                <Heading as="h1" align="center">
                    Get in Touch!
                </Heading>
                <Section>
                    <Form onSubmit={handleSubmit(submitHandler)} ariaLabel="Contact form">
                        <Form.Fieldset>
                            <Form.Label for="name">Full name</Form.Label>
                            <Form.Input
                                name="name"
                                control={control}
                                type="text"
                                autoComplete="name"
                            />
                        </Form.Fieldset>
                        <Form.Fieldset>
                            <Form.Label for="email">Email</Form.Label>
                            <Form.Input
                                name="email"
                                control={control}
                                type="text"
                                autoComplete="email"
                            />
                        </Form.Fieldset>
                        <Form.Fieldset>
                            <Form.Label for="phone">Phone</Form.Label>
                            <Form.Input
                                name="phone"
                                control={control}
                                type="tel"
                                autoComplete="tel"
                            />
                        </Form.Fieldset>
                        <Form.Fieldset>
                            <Form.Label for="message">Message</Form.Label>
                            <Form.TextArea
                                name="message"
                                control={control}
                                maxLength={ContactConstants.fieldLimits.message.max}
                                rows={5}
                            />
                        </Form.Fieldset>
                        <LoadingIndicator show={isLoading} />
                        {submitErrorMessage && (
                            <Paragraph tone="error">{submitErrorMessage}</Paragraph>
                        )}
                        <Form.ButtonGroup>
                            <Form.Button type="submit" disabled={isLoading || showMessageAck}>
                                Send Message
                            </Form.Button>
                        </Form.ButtonGroup>
                    </Form>
                </Section>
            </Main>
        </Screen>
    )
}
