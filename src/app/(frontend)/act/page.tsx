import Link from 'next/link'
import React from 'react'

import { getPayloadClient } from '@/lib/payload'

const FALLBACK_ACTIONS = [
  {
    title: 'Adopt a prisoner',
    body: 'Provide regular support for the immediate and long-term needs of a political prisoner. Make a lasting impact.',
    href: '/adopt',
    buttonLabel: 'Adopt',
  },
  {
    title: 'Write a letter',
    body: 'Use your voice! Join our letter-writing and lobbying campaigns.',
    href: '/write',
    buttonLabel: 'Write',
  },
  {
    title: 'Join',
    body: 'Get involved with ICHRP Canada and the campaign.',
    href: '/join',
    buttonLabel: 'Join',
  },
  {
    title: 'Resources',
    body: 'Download briefing documents and letter templates.',
    href: '/resources',
    buttonLabel: 'Browse',
  },
]

export default async function ActRoute() {
  let heading = 'Act'
  let intro = 'There are many ways to support political prisoners. Choose an action below.'
  let actions = FALLBACK_ACTIONS

  try {
    const payload = await getPayloadClient()
    const act = await payload.findGlobal({ slug: 'act-page', depth: 0 })
    heading = act.heading || heading
    intro = act.intro || intro
    if (act.actions?.length) {
      actions = act.actions.map((action) => ({
        title: action.title,
        body: action.body || '',
        href: action.href,
        buttonLabel: action.buttonLabel || 'Get started',
      }))
    }
  } catch {
    // Use fallbacks.
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-gray-500">{intro}</p>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {actions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="group relative rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm transition duration-75 hover:-translate-y-0.5 hover:shadow-md"
          >
            <h2 className="text-xl font-bold text-gray-900">{action.title}</h2>
            <p className="mt-3 text-base text-gray-600">{action.body}</p>
            <span className="mt-6 inline-flex items-center text-base font-medium text-blue-600 group-hover:text-blue-500">
              {action.buttonLabel}
              <span aria-hidden="true" className="ml-2 transition group-hover:translate-x-0.5">
                →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
