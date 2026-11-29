import Link from 'next/link'
import React from 'react'

import { getPayloadClient } from '@/lib/payload'

export default async function AdoptRoute() {
  let adoptable: { id: number | string; fullName: string; summary?: string | null }[] = []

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
    adoptable = result.docs.map((doc) => ({
      id: doc.id,
      fullName: doc.fullName,
      summary: doc.summary,
    }))
  } catch {
    // Empty until content exists.
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Adopt a Prisoner
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-gray-500">
          Choose someone to support through letters, advocacy, and solidarity. Registrations are
          stored for organizers to follow up.
        </p>
      </header>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/adopt/form"
          className="inline-flex items-center justify-center rounded-md border border-transparent bg-red-600 px-6 py-3 text-base font-medium text-white shadow-sm transition hover:bg-red-500"
        >
          Start registration
        </Link>
        <Link
          href="/act"
          className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
        >
          Back to Act
        </Link>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900">Available to adopt</h2>
        {!adoptable.length ? (
          <p className="mt-4 text-base text-gray-500">
            No adoptable prisoners yet. Mark prisoner records as “Show in Adopt a Prisoner picker”
            in admin.
          </p>
        ) : (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {adoptable.map((prisoner) => (
              <li
                key={prisoner.id}
                className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-gray-900">{prisoner.fullName}</h3>
                {prisoner.summary ? (
                  <p className="mt-2 text-sm text-gray-600">{prisoner.summary}</p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
