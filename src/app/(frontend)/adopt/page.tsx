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
    <div className="page">
      <h1>Adopt a Prisoner</h1>
      <p className="lede">
        Choose someone to support through letters, advocacy, and solidarity. This draft page lists
        adoptable prisoners from the CMS; the multi-step registration form lands in a follow-up PR.
      </p>

      <p className="cta-row">
        <Link className="button" href="/adopt/form">
          Start registration
        </Link>
        <Link className="button-secondary" href="/act">
          Back to Act
        </Link>
      </p>

      <section className="section">
        <h2>Available to adopt</h2>
        {!adoptable.length ? (
          <p className="muted">
            No adoptable prisoners yet. Mark prisoner records as “Show in Adopt a Prisoner picker” in
            admin.
          </p>
        ) : (
          <ul className="list">
            {adoptable.map((prisoner) => (
              <li key={prisoner.id}>
                <strong>{prisoner.fullName}</strong>
                {prisoner.summary ? <p className="muted">{prisoner.summary}</p> : null}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
