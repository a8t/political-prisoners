import Link from 'next/link'
import React from 'react'

export default function JoinRoute() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Join</h1>
        <p className="mt-4 max-w-3xl text-lg text-gray-500">
          Get involved with ICHRP Canada and the Set Them Free campaign.
        </p>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">Volunteer</h2>
          <p className="mt-3 text-base text-gray-600">
            Help with outreach, translation, events, and case support.
          </p>
        </article>
        <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">Stay in touch</h2>
          <p className="mt-3 text-base text-gray-600">
            Newsletter wiring comes later. For now, explore other campaign actions.
          </p>
          <Link href="/act" className="mt-6 inline-flex items-center font-medium text-blue-600">
            See other actions →
          </Link>
        </article>
      </div>
    </div>
  )
}
