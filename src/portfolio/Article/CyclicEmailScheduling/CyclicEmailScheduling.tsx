/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import cyclicImg from '@portfolio/assets/blog/cyclic_email_scheduling/cyclic.png'
import cronMenuOptionImg from '@portfolio/assets/blog/cyclic_email_scheduling/cron_menu_option.png'
import newCronTaskImg from '@portfolio/assets/blog/cyclic_email_scheduling/new_cron_task.png'
import editCronTaskImg from '@portfolio/assets/blog/cyclic_email_scheduling/edit_cron_task.png'
import cronExpressionSyntaxImg from '@portfolio/assets/blog/cyclic_email_scheduling/cron_expression_syntax.png'
import finalisedCronTaskImg from '@portfolio/assets/blog/cyclic_email_scheduling/finalised_cron_task.png'
import { Figure } from '@shared-components/Figure'
import { Code, Heading, Paragraph, Section } from '@common-ux'
import { CyclicEmailSchedulingCode } from './CyclicEmailScheduling.code'
import { Article } from '../Article'
import { InlineReference } from '../components/InlineReference'
import { getReferenceList } from '../References.data'

type CyclicEmailSchedulingProps = {
    pageName: string
    path: string
}

/**
 * The Cyclic Email Scheduling article: a repeating email sent from a scheduled job.
 *
 * @param props - the page's name and path, which the article shell takes.
 * @example
 * <CyclicEmailScheduling pageName="Cyclic Email Scheduling" path={path} />
 */
export const CyclicEmailScheduling = ({ pageName, path }: CyclicEmailSchedulingProps) => {
    const references = getReferenceList(path)
    return (
        <Article pageName={pageName} path={path} title="Cyclic Email Scheduling">
            <Heading as="h1">Sheduling Emails on Cyclic</Heading>
            <Section>
                <Figure
                    image={cyclicImg}
                    size="md"
                    bgColor="white"
                    alt="Cyclic Logo"
                    zoomAllowed={false}
                />
                <Paragraph>
                    Email scheduling is a valuable tool for optimising communication. It enables you
                    to send emails conveniently, improving productivity and ensuring messages reach
                    their audience when they're most likely to engage. Whether for follow-ups,
                    marketing campaigns, or avoiding clutter in inboxes, it enhances organisation
                    and supports thoughtful, efficient communication.
                </Paragraph>
                <Paragraph>
                    In NodeJs, scheduling emails can be done effortlessly using npm NodeCron and
                    NodeMailer. <strong>NodeMailer</strong> is a Node JS module that allows you to
                    send emails from your server easily. It is a zero-dependency module for all Node
                    JS-compatible applications. The emails sent can be plain text, attachments, or
                    HTML.
                    <InlineReference reference={references[0]} />
                    Cron is a job scheduling function that allows users to trigger specific tasks at
                    designated times. It is a background process executing non-interactive jobs.
                    <InlineReference reference={references[1]} />
                    <strong>NodeCron</strong> is a cron task scheduler for NodeJs applications.
                </Paragraph>
            </Section>
            <Section>
                <Heading as="h2">Why NodeCron Doesn't Work on Cyclic?</Heading>
                <Paragraph>A simple NodeCron solution looks like the following:</Paragraph>
                <Code
                    fileName="scheduler.js"
                    language="javascript"
                    content={CyclicEmailSchedulingCode.nodeCron}
                />
                <Paragraph>
                    However, NodeCron relies on a continuous server environment to run scheduled
                    tasks at specific times or intervals. In serverless environments like Cyclic.sh,
                    the server is not continuously running; it's event-driven and only executes code
                    in response to specific events or triggers. This serverless architecture doesn't
                    support traditional cron jobs because there's no persistent server to run them.
                    So, serverless means applications are only on for the time it takes to process
                    individual requests. They are suspended immediately after each response is sent.
                    <InlineReference reference={references[2]} />
                    So, your scheduler will silently fail without any logging or error messages.
                </Paragraph>
            </Section>
            <Section>
                <Heading as="h2">The Workaround</Heading>
                <Paragraph>
                    I will present a workaround solution using a simple example scenario. Suppose I
                    want to create an email scheduler that triggers every midnight and sends an
                    email to a specific email address with some essential information, for instance,
                    a daily breakdown of website activity statistics. I will use NodeMailer for my
                    email-sending function, so let's install it:
                </Paragraph>
                <Code
                    fileName="Terminal"
                    language="powershell"
                    content={CyclicEmailSchedulingCode.nodemailerInstall}
                />
                <Paragraph>
                    We define a function called sendEmail that sends an email message. We then set
                    up the sender's and recipient's email addresses, email subject, and the email's
                    content (HTML format in this case). We also have to configure the email server
                    settings, including authentication and secure communication, using TLS,
                    specifically for Gmail in this example. Our sendEmail is asynchronous and
                    returns a promise that resolves to information about the sent email if
                    successful or an error if there's an issue.
                </Paragraph>
                <Code
                    fileName="sendEmail.js"
                    language="javascript"
                    content={CyclicEmailSchedulingCode.sendEmail}
                />
                <Paragraph>
                    Now that we have an email sender function, we may set up an API endpoint to POST
                    emails. However, as I mentioned, this endpoint is not automated with NodeJS.
                </Paragraph>
                <Code
                    fileName="sheduled.js"
                    language="javascript"
                    content={CyclicEmailSchedulingCode.route}
                />
            </Section>
            <Section>
                <Heading as="h2">Set Up a Cron Job on Cyclic</Heading>
                <Paragraph>
                    Now, I assume that you are registered and already have a Git Project hosted by
                    Cyclic, but in case you need some help with the basic repository deployment,
                    please check out this
                    <InlineReference reference={references[3]} />
                    link. Go to your project and click the Cron menu option.
                </Paragraph>
                <Figure
                    image={cronMenuOptionImg}
                    size="lg"
                    bgColor="white"
                    alt="Cron Menu Option"
                    zoomAllowed={true}
                    caption="Cron Menu Option - Cyclic.sh"
                />
                <Paragraph>Create a new cron task:</Paragraph>
                <Figure
                    image={newCronTaskImg}
                    size="lg"
                    bgColor="white"
                    alt="Create New Cron Task"
                    zoomAllowed={true}
                    caption="Create New Cron Task - Cyclic.sh"
                />
                <Paragraph>
                    Set the method to POST and the API endpoint path you defined for your email
                    scheduling. You can choose between running once or schedule options, so if you
                    want to schedule your emailer for daily reports, select the schedule option.
                </Paragraph>
                <Figure
                    image={editCronTaskImg}
                    size="lg"
                    bgColor="white"
                    alt="Edit Cron Task"
                    zoomAllowed={true}
                    caption="Edit Cron Task - Cyclic.sh"
                />
                <Paragraph>
                    Lastly, set the schedule time using cron expressions. Cron Expressions are, in
                    most cases, a string of five fields, which make up the building blocks of every
                    Cron expression. Each field represents a specific time unit, so the different
                    fields represent minutes, hours, days of the month, months, and days of the
                    week, respectively.
                    <InlineReference reference={references[4]} />
                </Paragraph>
                <Figure
                    image={cronExpressionSyntaxImg}
                    size="md"
                    bgColor="white"
                    alt="Cron Expression Syntax"
                    zoomAllowed={true}
                    caption="Cron Expression Syntax - Cyclic.sh"
                />
                <Paragraph>
                    To set our schedule to midnight that repeats every day, we can use the "0 0 * *
                    *" expression, where the first 0 means the minute, the second the hour, and the
                    last three values are left as wildcards. After saving the cron job, you should
                    see your cron task and the next scheduled run time.
                </Paragraph>
                <Figure
                    image={finalisedCronTaskImg}
                    size="lg"
                    bgColor="white"
                    alt="Finalised Cron Task"
                    zoomAllowed={true}
                    caption="Finalised Cron Task - Cyclic.sh"
                />
            </Section>
        </Article>
    )
}
