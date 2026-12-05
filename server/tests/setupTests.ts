import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { afterAll, afterEach, beforeAll, beforeEach } from 'vitest'
import { DateTime } from '@common-utils'
import type { Optional } from '@common-utils'

const startupTimeout = DateTime.Units.Ms.fromHour(1)

let mongo: Optional<MongoMemoryServer>

beforeAll(async () => {
    mongo = await MongoMemoryServer.create()
    await mongoose.connect(mongo.getUri())
}, startupTimeout)

beforeEach(() => (process.env.JWT_PRIVATE_KEY = 'spec-signing-key'))

afterEach(async () => {
    const collections = Object.values(mongoose.connection.collections)
    await Promise.all(collections.map((collection) => collection.deleteMany({})))
})

afterAll(async () => {
    await mongoose.disconnect()
    if (mongo) await mongo.stop()
})
