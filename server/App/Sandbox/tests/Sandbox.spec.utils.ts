import { SandboxService } from '../Sandbox.service'

/**
 * Asks the sandbox for a case, as a promise, so a refusal reaches the shared expect helper the
 * way a service call does.
 *
 * @param sandboxCase - the case the answer is asked for.
 * @returns the answer, or a promise rejecting with the refusal.
 */
const getAnswer = (sandboxCase: string) =>
    Promise.resolve().then(() => SandboxService.answer(sandboxCase))

export const SandboxTestUtils = { getAnswer }
