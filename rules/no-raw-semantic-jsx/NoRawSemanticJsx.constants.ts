import type { LintRegistration } from './NoRawSemanticJsx.types.js'

export const NoRawSemanticJsxConstants = {
    /** One replacement — the element must not be used raw. */
    Error: [
        {
            tag: 'h1',
            severity: 'error',
            replacements: ['Heading'],
            message: 'Use Heading instead of h1.',
        },
        {
            tag: 'h2',
            severity: 'error',
            replacements: ['Heading'],
            message: 'Use Heading instead of h2.',
        },
        {
            tag: 'h3',
            severity: 'error',
            replacements: ['Heading'],
            message: 'Use Heading instead of h3.',
        },
        {
            tag: 'h4',
            severity: 'error',
            replacements: ['Heading'],
            message: 'Use Heading instead of h4.',
        },
        {
            tag: 'h5',
            severity: 'error',
            replacements: ['Heading'],
            message: 'Use Heading instead of h5.',
        },
        {
            tag: 'h6',
            severity: 'error',
            replacements: ['Heading'],
            message: 'Use Heading instead of h6.',
        },
        {
            tag: 'p',
            severity: 'error',
            replacements: ['Paragraph'],
            message: 'Use Paragraph instead of p.',
        },
        {
            tag: 'small',
            severity: 'error',
            replacements: ['Caption'],
            message: 'Use Caption instead of small.',
        },
        {
            tag: 'code',
            severity: 'error',
            replacements: ['CodeText'],
            message: 'Use CodeText instead of code.',
        },
        {
            tag: 'blockquote',
            severity: 'error',
            replacements: ['BlockQuote'],
            message: 'Use BlockQuote instead of blockquote.',
        },
        {
            tag: 'ul',
            severity: 'error',
            replacements: ['List'],
            message: 'Use List instead of ul.',
        },
        {
            tag: 'ol',
            severity: 'error',
            replacements: ['List'],
            message: 'Use List instead of ol.',
        },
        { tag: 'a', severity: 'error', replacements: ['Link'], message: 'Use Link instead of a.' },
        {
            tag: 'table',
            severity: 'error',
            replacements: ['Table'],
            message: 'Use Table instead of table.',
        },
        {
            tag: 'figure',
            severity: 'error',
            replacements: ['Figure'],
            message: 'Use Figure instead of figure.',
        },
        {
            tag: 'dialog',
            severity: 'error',
            replacements: ['Dialog'],
            message: 'Use Dialog instead of dialog.',
        },
        {
            tag: 'form',
            severity: 'error',
            replacements: ['Form'],
            message: 'Use Form instead of form.',
        },
        {
            tag: 'label',
            severity: 'error',
            replacements: ['Form.Label'],
            message: 'Use Form.Label instead of label.',
        },
        {
            tag: 'input',
            severity: 'error',
            replacements: ['Form.Input'],
            message: 'Use Form.Input instead of input.',
        },
        {
            tag: 'textarea',
            severity: 'error',
            replacements: ['Form.TextArea'],
            message: 'Use Form.TextArea instead of textarea.',
        },
        {
            tag: 'button',
            severity: 'error',
            replacements: ['Form.Button'],
            message: 'Use Form.Button instead of button.',
        },
        {
            tag: 'fieldset',
            severity: 'error',
            replacements: ['Form.Fieldset'],
            message: 'Use Form.Fieldset instead of fieldset.',
        },
        {
            tag: 'header',
            severity: 'error',
            replacements: ['Header'],
            message: 'Use Header instead of header.',
        },
        {
            tag: 'main',
            severity: 'error',
            replacements: ['Main'],
            message: 'Use Main instead of main.',
        },
        {
            tag: 'aside',
            severity: 'error',
            replacements: ['Sidebar'],
            message: 'Use Sidebar instead of aside.',
        },
    ] satisfies LintRegistration[],
    /** Several replacements — the element serves many layouts, so the choice is the writer's. */
    Warn: [
        {
            tag: 'section',
            severity: 'warn',
            replacements: ['Section', 'Region', 'Card'],
            message: 'Use Section, Region or Card instead of section.',
        },
        {
            tag: 'div',
            severity: 'warn',
            replacements: ['Box', 'Stack', 'Inline', 'Grid', 'Split', 'Spacer', 'Region', 'Card'],
            message:
                'Use a layout component instead of div. Box, Stack, Inline, Grid, Split or Spacer.',
        },
        {
            tag: 'span',
            severity: 'error',
            replacements: ['Text'],
            message: 'Use Text instead of span.',
        },
    ] satisfies LintRegistration[],
}
