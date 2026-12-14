import type { DemoForm } from './Forms.types'

export const FormsDefaults = {
    defaults: {
        name: '',
        email: '',
        password: '',
        age: '',
        dob: '',
        dobNative: '',
        bio: '',
        description: '',
        role: 'user',
        hasParent: false,
        terms: false,
        framework: '',
        language: '',
    } satisfies DemoForm,
}
