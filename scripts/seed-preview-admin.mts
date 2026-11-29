/**
 * Upsert a Payload admin (users) account on an empty/preview database.
 *
 * Env:
 *   DATABASE_URL            — required
 *   PAYLOAD_SECRET          — required
 *   PREVIEW_ADMIN_EMAIL     — required
 *   PREVIEW_ADMIN_PASSWORD  — required
 *   PREVIEW_ADMIN_NAME      — optional (default "Preview Admin")
 *
 * Run with NODE_ENV=development (or unset production) so @payloadcms/db-postgres
 * can push schema onto a fresh Coolify preview DB.
 */
import { getPayload } from 'payload'
import config from '../src/payload.config.js'

const email = process.env.PREVIEW_ADMIN_EMAIL?.trim()
const password = process.env.PREVIEW_ADMIN_PASSWORD
const name = process.env.PREVIEW_ADMIN_NAME?.trim() || 'Preview Admin'

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required')
  process.exit(1)
}
if (!process.env.PAYLOAD_SECRET) {
  console.error('PAYLOAD_SECRET is required')
  process.exit(1)
}
if (!email || !password) {
  console.error('PREVIEW_ADMIN_EMAIL and PREVIEW_ADMIN_PASSWORD are required')
  process.exit(1)
}

const payload = await getPayload({ config })

const existing = await payload.find({
  collection: 'users',
  where: { email: { equals: email } },
  limit: 1,
  overrideAccess: true,
})

if (existing.docs[0]) {
  await payload.update({
    collection: 'users',
    id: existing.docs[0].id,
    data: { email, password, name },
    overrideAccess: true,
  })
  console.log(`Updated preview admin ${email}`)
} else {
  await payload.create({
    collection: 'users',
    data: { email, password, name },
    overrideAccess: true,
  })
  console.log(`Created preview admin ${email}`)
}

process.exit(0)
