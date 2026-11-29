import React from 'react'

import { getPayloadClient } from '@/lib/payload'

type PrisonerCard = {
  id: number | string
  fullName: string
  summary?: string | null
  detentionCenter?: string | null
  priorityRelease?: boolean | null
  featured?: boolean | null
  caseStatus?: string | null
}

export default async function LearnRoute() {
  let heading = 'Learn'
  let intro =
    'These are some of the political prisoners in the Philippines. Featured stories and priority-release cases appear first.'
  let featuredHeading = 'Featured stories'
  let priorityHeading = 'Priority for urgent release'
  let allHeading = 'All political prisoners'
  let featured: PrisonerCard[] = []
  let priority: PrisonerCard[] = []
  let all: PrisonerCard[] = []

  try {
    const payload = await getPayloadClient()
    const [learn, prisoners] = await Promise.all([
      payload.findGlobal({ slug: 'learn-page', depth: 0 }),
      payload.find({
        collection: 'prisoners',
        depth: 0,
        limit: 100,
        where: {
          caseStatus: { equals: 'detained' },
        },
        sort: 'fullName',
      }),
    ])

    heading = learn.heading || heading
    intro = learn.intro || intro
    featuredHeading = learn.featuredHeading || featuredHeading
    priorityHeading = learn.priorityHeading || priorityHeading
    allHeading = learn.allHeading || allHeading

    all = prisoners.docs as PrisonerCard[]
    featured = all.filter((p) => p.featured)
    priority = all.filter((p) => p.priorityRelease)
  } catch {
    // Empty lists until the DB is wired and content is imported.
  }

  return (
    <div className="page">
      <h1>{heading}</h1>
      <p className="lede">{intro}</p>

      <section className="section">
        <h2>{featuredHeading}</h2>
        <PrisonerList items={featured} empty="No featured prisoners yet — mark records as Featured in admin." />
      </section>

      <section className="section">
        <h2>{priorityHeading}</h2>
        <PrisonerList
          items={priority}
          empty="No priority-release cases yet — use “Priority for urgent release” in admin."
        />
      </section>

      <section className="section">
        <h2>{allHeading}</h2>
        <PrisonerList items={all} empty="No prisoners in the CMS yet. Import from Airtable or add them in admin." />
      </section>
    </div>
  )
}

function PrisonerList({ items, empty }: { items: PrisonerCard[]; empty: string }) {
  if (!items.length) {
    return <p className="muted">{empty}</p>
  }

  return (
    <ul className="list">
      {items.map((prisoner) => (
        <li key={prisoner.id}>
          {prisoner.priorityRelease ? <span className="badge">Priority</span> : null}
          {prisoner.featured ? <span className="badge">Featured</span> : null}
          <strong>{prisoner.fullName}</strong>
          {prisoner.detentionCenter ? (
            <span className="muted"> — {prisoner.detentionCenter}</span>
          ) : null}
          {prisoner.summary ? <p className="muted">{prisoner.summary}</p> : null}
        </li>
      ))}
    </ul>
  )
}
