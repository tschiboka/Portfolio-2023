import { Accessor, Test } from '@common-ux/Test'

const LABEL = 'test-code'

const getCodeBlock = () => Test.Code('test-code')

const clickCopyIcon = async () => Accessor.user.click(getCodeBlock().Get.copyIcon())

const mockCopyToClipboard = vi.fn().mockResolvedValue(undefined)

export const CodeTestUtils = { LABEL, getCodeBlock, clickCopyIcon, mockCopyToClipboard }
