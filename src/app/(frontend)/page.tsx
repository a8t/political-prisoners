import Link from 'next/link'
import React from 'react'

import { getPayloadClient } from '@/lib/payload'

export default async function HomePage() {
  let heroHeading = 'Set Them Free'
  let heroSubheading =
    'Join the campaign to free all political prisoners in the Philippines.'
  let heroCtaLabel = 'Take action'
  let heroCtaHref = '/act'
  let learnHeading = 'Learn'
  let learnBody =
    'Meet the political prisoners and understand why we demand their release.'
  let actHeading = 'Act'
  let actBody = 'Adopt a prisoner, write letters, join the campaign, and share resources.'

  try {
    const payload = await getPayloadClient()
    const homepage = await payload.findGlobal({ slug: 'homepage', depth: 0 })
    heroHeading = homepage.heroHeading || heroHeading
    heroSubheading = homepage.heroSubheading || heroSubheading
    heroCtaLabel = homepage.heroCtaLabel || heroCtaLabel
    heroCtaHref = homepage.heroCtaHref || heroCtaHref
    learnHeading = homepage.learnHeading || learnHeading
    learnBody = homepage.learnBody || learnBody
    actHeading = homepage.actHeading || actHeading
    actBody = homepage.actBody || actBody
  } catch {
    // Fallbacks keep the draft site readable offline.
  }

  return (
    <>
      <section className="hero">
        <p className="muted">ICHRP Canada</p>
        <h1 className="hero__brand">{heroHeading}</h1>
        <p className="hero__sub">{heroSubheading}</p>
        <div className="hero__actions">
          <Link className="button" href={heroCtaHref}>
            {heroCtaLabel}
          </Link>
          <Link className="button-secondary" href="/learn">
            Learn their stories
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="grid">
          <article className="tile">
            <h3>{learnHeading}</h3>
            <p>{learnBody}</p>
            <p className="cta-row">
              <Link href="/learn">Go to Learn →</Link>
            </p>
          </article>
          <article className="tile">
            <h3>{actHeading}</h3>
            <p>{actBody}</p>
            <p className="cta-row">
              <Link href="/act">Go to Act →</Link>
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
