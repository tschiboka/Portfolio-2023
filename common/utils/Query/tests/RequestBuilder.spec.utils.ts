import * as apiPathBuilderModule from '../../Paths/apiPathBuilder'
import { ApiClient } from '../ApiClient'
import type { AxiosMethodMock } from './RequestBuilder.spec.types'
import type { Dictionary } from '../../Generics'

const mockedAxios = ApiClient.instance as unknown as {
    get: AxiosMethodMock
    post: AxiosMethodMock
    put: AxiosMethodMock
    patch: AxiosMethodMock
    delete: AxiosMethodMock
    head: AxiosMethodMock
    options: AxiosMethodMock
}

const TEST_TOKEN = 'test-session-token'

const mockApiPathBuilder = () => {
    const apiRoutes: Dictionary<string> = {
        Login: 'login',
        Message: 'message',
    }
    const projectRoutes: Dictionary<string> = {
        Gym: 'projects/gym',
    }
    vi.spyOn(apiPathBuilderModule, 'buildApiPath').mockImplementation((pathName: string) => {
        if (pathName in projectRoutes) return `http://localhost:5000/${projectRoutes[pathName]}`
        return `http://localhost:5000/api/${apiRoutes[pathName]}`
    })
}

export const RequestBuilderTestUtils = { mockedAxios, TEST_TOKEN, mockApiPathBuilder }
