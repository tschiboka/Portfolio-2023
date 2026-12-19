/** What `/version.json` carries: the build the page is running against. */
export type GetVersionResponse = {
    version?: string
    sha: string
    message: string
    date: string
}
