import { redirect } from 'next/navigation'
import React from 'react'

import { getPayloadClient } from '@/lib/payload'

async function submitAdoptForm(formData: FormData) {
  'use server'

  const prisoner = String(formData.get('prisoner') || '')
  const contactName = String(formData.get('contactName') || '')
  const contactEmail = String(formData.get('contactEmail') || '')

  if (!prisoner || !contactName || !contactEmail) {
    redirect('/adopt/form?error=missing')
  }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'adopt-submissions',
      data: {
        prisoner: Number.isNaN(Number(prisoner)) ? prisoner : Number(prisoner),
        contactName,
        contactEmail,
        contactPhone: String(formData.get('contactPhone') || '') || undefined,
        organizationName: String(formData.get('organizationName') || '') || undefined,
        city: String(formData.get('city') || '') || undefined,
        province: String(formData.get('province') || '') || undefined,
        country: String(formData.get('country') || '') || undefined,
        message: String(formData.get('message') || '') || undefined,
        status: 'new',
      },
      overrideAccess: false,
    })
  } catch {
    redirect('/adopt/form?error=save')
  }

  redirect('/adopt/thanks')
}

export default async function AdoptFormRoute({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const params = await searchParams
  let options: { id: string | number; fullName: string }[] = []

  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'prisoners',
      depth: 0,
      limit: 100,
      where: {
        and: [{ adoptable: { equals: true } }, { caseStatus: { equals: 'detained' } }],
      },
      sort: 'fullName',
    })
    options = result.docs.map((doc) => ({ id: doc.id, fullName: doc.fullName }))
  } catch {
    // Form still renders; submit will fail until DB is available.
  }

  return (
    <div className="page">
      <h1>Adopt registration</h1>
      <p className="lede">
        Draft form — submissions are stored in the Adopt submissions collection for organizers.
      </p>

      {params.error === 'missing' ? (
        <p className="notice">Please choose a prisoner and fill in your name and email.</p>
      ) : null}
      {params.error === 'save' ? (
        <p className="notice">We could not save your registration. Try again or email the campaign.</p>
      ) : null}

      <form action={submitAdoptForm} className="form">
        <label>
          Prisoner
          <select name="prisoner" required defaultValue="">
            <option value="" disabled>
              Select someone…
            </option>
            {options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.fullName}
              </option>
            ))}
          </select>
        </label>
        <label>
          Your name
          <input name="contactName" required type="text" />
        </label>
        <label>
          Email
          <input name="contactEmail" required type="email" />
        </label>
        <label>
          Phone
          <input name="contactPhone" type="tel" />
        </label>
        <label>
          Organization
          <input name="organizationName" type="text" />
        </label>
        <label>
          City
          <input name="city" type="text" />
        </label>
        <label>
          Province / state
          <input name="province" type="text" />
        </label>
        <label>
          Country
          <input name="country" type="text" />
        </label>
        <label>
          Message
          <textarea name="message" />
        </label>
        <button className="button" type="submit">
          Submit registration
        </button>
      </form>
    </div>
  )
}
