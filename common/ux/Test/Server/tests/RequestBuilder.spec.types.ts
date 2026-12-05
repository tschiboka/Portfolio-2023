/** The body the `RequestBuilder` spec sends, and requires back in the `request` prop. */
export type RequestBuilderMock = {
    id: string
    userName: string
}

/** What the faked endpoint answers. */
export type RequestBuilderAnswered = {
    id: string
    message: string
}
