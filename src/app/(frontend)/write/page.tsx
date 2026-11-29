import Link from 'next/link'
import React from 'react'

export default function WriteRoute() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Write</h1>
        <p className="mt-4 max-w-3xl text-lg text-gray-500">
          Send letters to officials and embassies. Templates live in the Resources collection once
          uploaded in admin.
        </p>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <article className="rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">Letter templates</h2>
          <p className="mt-3 text-base text-gray-600">
            Embassy, Global Affairs Canada, and GRP letterheads.
          </p>
          <Link href="/resources" className="mt-6 inline-flex items-center font-medium text-blue-600">
            Open Resources →
          </Link>
        </article>
        <article className="rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">Why write</h2>
          <p className="mt-3 text-base text-gray-600">
            Public pressure matters. Coordinated letters keep cases visible to officials and the
            diplomatic community.
          </p>
        </article>
      </div>
    </div>
  )
}
