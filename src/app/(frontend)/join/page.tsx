import Link from 'next/link'
import React from 'react'

export default function JoinRoute() {
  return (
    <div className="page">
      <h1>Join</h1>
      <p className="lede">
        Draft page for getting involved with ICHRP Canada and the Set Them Free campaign. Contact and
        volunteer details will move into Site settings / page content next.
      </p>
      <div className="grid">
        <article className="tile">
          <h3>Volunteer</h3>
          <p>Help with outreach, translation, events, and case support.</p>
        </article>
        <article className="tile">
          <h3>Stay in touch</h3>
          <p>Newsletter and contact wiring are intentionally out of scope for this scaffold.</p>
          <p className="cta-row">
            <Link href="/act">See other actions →</Link>
          </p>
        </article>
      </div>
    </div>
  )
}
