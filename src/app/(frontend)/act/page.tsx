import Link from 'next/link'
import React from 'react'

import { getPayloadClient } from '@/lib/payload'

const FALLBACK_ACTIONS = [
  {
    title: 'Adopt a prisoner',
    body: 'Commit to supporting one political prisoner through letters, advocacy, and solidarity.',
    href: '/adopt',
    buttonLabel: 'Adopt',
  },
  {
    title: 'Write',
    body: 'Send letters to officials and embassies using our templates.',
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
    <div className="page">
      <h1>{heading}</h1>
      <p className="lede">{intro}</p>
      <div className="grid">
        {actions.map((action) => (
          <article className="tile" key={action.href}>
            <h3>{action.title}</h3>
            <p>{action.body}</p>
            <p className="cta-row">
              <Link className="button" href={action.href}>
                {action.buttonLabel}
              </Link>
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
