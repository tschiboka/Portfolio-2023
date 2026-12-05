import { MockBuilder } from '@common-ux/Test'

export const RegisterMocks = {
    registration: MockBuilder({
        fullName: 'Valid Name',
        userName: 'validuser',
        email: 'valid@email.com',
        password: 'ValidPass1!',
    }),
    registrationForm: MockBuilder({
        fullName: 'Valid Name',
        userName: 'validuser',
        email: 'valid@email.com',
        password: 'ValidPass1!',
        passwordConfirmation: 'ValidPass1!',
    }),
    registerSuccess: {
        message: 'Registration successful. Please check your email to verify your account.',
    },
    rejectedMessage: 'Registration failed',
}
