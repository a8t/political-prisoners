import Link from 'next/link'
import React from 'react'

export default function AdoptThanksRoute() {
  return (
    <div className="page">
      <h1>Thank you</h1>
      <p className="lede">
        Your Adopt a Prisoner registration was received. An organizer will follow up by email.
      </p>
      <p className="cta-row">
        <Link className="button" href="/resources">
          Browse resources
        </Link>
        <Link className="button-secondary" href="/">
          Back home
        </Link>
      </p>
    </div>
  )
}
