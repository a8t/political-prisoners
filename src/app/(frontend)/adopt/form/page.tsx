import { redirect } from 'next/navigation'
import React from 'react'

import { getPayloadClient } from '@/lib/payload'

async function submitAdoptForm(formData: FormData) {
  'use server'

  const prisonerId = Number(formData.get('prisoner'))
  const contactName = String(formData.get('contactName') || '')
  const contactEmail = String(formData.get('contactEmail') || '')

  if (!Number.isFinite(prisonerId) || !contactName || !contactEmail) {
    redirect('/adopt/form?error=missing')
  }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'adopt-submissions',
      data: {
        prisoner: prisonerId,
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

const fieldClass =
  'mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-red-500 focus:outline-none focus:ring-red-500 sm:text-sm'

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
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Adopt registration
        </h1>
        <p className="mt-4 text-lg text-gray-500">
          Submissions are stored in the Adopt submissions collection for organizers.
        </p>
      </header>

      {params.error === 'missing' ? (
        <div className="mt-6 rounded-md bg-red-50 p-4 text-sm text-red-700">
          Please choose a prisoner and fill in your name and email.
        </div>
      ) : null}
      {params.error === 'save' ? (
        <div className="mt-6 rounded-md bg-red-50 p-4 text-sm text-red-700">
          We could not save your registration. Try again or email the campaign.
        </div>
      ) : null}

      <form action={submitAdoptForm} className="mt-8 space-y-6">
        <label className="block text-sm font-medium text-gray-700">
          Prisoner
          <select name="prisoner" required defaultValue="" className={fieldClass}>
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
        <label className="block text-sm font-medium text-gray-700">
          Your name
          <input name="contactName" required type="text" className={fieldClass} />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Email
          <input name="contactEmail" required type="email" className={fieldClass} />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Phone
          <input name="contactPhone" type="tel" className={fieldClass} />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Organization
          <input name="organizationName" type="text" className={fieldClass} />
        </label>
        <div className="grid gap-6 sm:grid-cols-3">
          <label className="block text-sm font-medium text-gray-700">
            City
            <input name="city" type="text" className={fieldClass} />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Province / state
            <input name="province" type="text" className={fieldClass} />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Country
            <input name="country" type="text" className={fieldClass} />
          </label>
        </div>
        <label className="block text-sm font-medium text-gray-700">
          Message
          <textarea name="message" rows={4} className={fieldClass} />
        </label>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-md border border-transparent bg-red-600 px-6 py-3 text-base font-medium text-white shadow-sm transition hover:bg-red-500 sm:w-auto"
        >
          Submit registration
        </button>
      </form>
    </div>
  )
}
