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
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-gray-500">{intro}</p>
      </header>

      <PrisonerSection id="featured" title={featuredHeading} items={featured} empty="No featured prisoners yet — mark records as Featured in admin." />
      <PrisonerSection
        id="priority"
        title={priorityHeading}
        items={priority}
        empty="No priority-release cases yet — use “Priority for urgent release” in admin."
      />
      <PrisonerSection
        id="all"
        title={allHeading}
        items={all}
        empty="No prisoners in the CMS yet. Import from Airtable or add them in admin."
      />
    </div>
  )
}

function PrisonerSection({
  id,
  title,
  items,
  empty,
}: {
  id: string
  title: string
  items: PrisonerCard[]
  empty: string
}) {
  return (
    <section id={id} className="mt-12 scroll-mt-24">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      {!items.length ? (
        <p className="mt-4 text-base text-gray-500">{empty}</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((prisoner) => (
            <li
              key={prisoner.id}
              className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-2 flex flex-wrap gap-2">
                {prisoner.priorityRelease ? (
                  <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
                    Priority
                  </span>
                ) : null}
                {prisoner.featured ? (
                  <span className="inline-flex items-center rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-medium text-teal-800">
                    Featured
                  </span>
                ) : null}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{prisoner.fullName}</h3>
              {prisoner.detentionCenter ? (
                <p className="mt-1 text-sm text-gray-500">{prisoner.detentionCenter}</p>
              ) : null}
              {prisoner.summary ? (
                <p className="mt-3 text-sm leading-6 text-gray-600">{prisoner.summary}</p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
