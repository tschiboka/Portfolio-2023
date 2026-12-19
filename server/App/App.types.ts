/** How `App.create` wires the app. */
export type AppCreateOptions = {
    /** Mount the OpenAPI validator; off for a test app whose routes are not in the API. */
    contract?: boolean
}
