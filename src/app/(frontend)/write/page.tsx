import Link from 'next/link'
import React from 'react'

export default function WriteRoute() {
  return (
    <div className="page">
      <h1>Write</h1>
      <p className="lede">
        Draft skeleton for letter-writing actions. Downloadable templates will come from the Resources
        collection once files are uploaded in admin.
      </p>
      <div className="grid">
        <article className="tile">
          <h3>Letter templates</h3>
          <p>Embassy, Global Affairs Canada, and GRP letterheads.</p>
          <p className="cta-row">
            <Link href="/resources">Open Resources →</Link>
          </p>
        </article>
        <article className="tile">
          <h3>Why write</h3>
          <p>
            Public pressure matters. Coordinated letters keep cases visible to officials and the
            diplomatic community.
          </p>
        </article>
      </div>
    </div>
  )
}
