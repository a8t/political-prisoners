import Link from 'next/link'
import React from 'react'

export default function AdoptThanksRoute() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-lg bg-green-50 p-8 ring-1 ring-green-100">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Thank you</h1>
        <p className="mt-4 text-lg text-gray-600">
          Your Adopt a Prisoner registration was received. An organizer will follow up by email.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/resources"
            className="inline-flex items-center justify-center rounded-md bg-red-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-500"
          >
            Browse resources
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  )
}
