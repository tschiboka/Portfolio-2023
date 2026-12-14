import { Codecs } from '@common-utils'
import type { Codec } from '@common-utils'
import type { FilterConfig } from '../TableFilter'

const typeCodecMap = {
    text: Codecs.text,
    search: Codecs.text,
    date: Codecs.text,
    option: Codecs.text,
    number: Codecs.number,
    checkbox: Codecs.checkbox,
} as Record<FilterConfig['type'], Codec<unknown>>

// Resolves the URL codec for a filter config, honouring a per-filter encode/decode override.
const buildCodec = (config: FilterConfig): Codec<unknown> => {
    const base: Codec<unknown> = typeCodecMap[config.type]
    return {
        encode: config.encode ?? base.encode,
        decode: config.decode ?? base.decode,
    }
}

export const TableUrlPersistenceConfig = { buildCodec }
