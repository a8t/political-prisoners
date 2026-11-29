import Link from 'next/link'
import React from 'react'

import { getPayloadClient } from '@/lib/payload'

export default async function HomePage() {
  let heroHeading = 'Nobody should be imprisoned for their political beliefs'
  let heroSubheading =
    'There are hundreds of political prisoners in the Philippines. Join the movement to set them free.'
  let heroCtaLabel = 'Get involved'
  let heroCtaHref = '/act'
  let learnHeading = 'Learn more'
  let learnBody =
    'Find out why so many people are imprisoned for their political beliefs. Meet the prisoners and explore their conditions.'
  let actHeading = 'Act now'
  let actBody = 'With your help, we can free all political prisoners in the Philippines.'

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
      <section className="relative overflow-hidden bg-gray-900">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#7f1d1d_0%,_transparent_45%),linear-gradient(135deg,_#111827_0%,_#1f2937_55%,_#111827_100%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24">
          <div className="max-w-3xl lg:ml-auto lg:text-right">
            <p className="text-sm font-semibold uppercase tracking-wider text-red-300">
              ICHRP Canada
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-100 sm:text-5xl md:text-6xl">
              {heroHeading.includes('imprisoned') ? (
                <>
                  Nobody should be
                  <br />
                  <span className="text-red-500">imprisoned</span> for their
                  <br />
                  political beliefs
                </>
              ) : (
                heroHeading
              )}
            </h1>
            <p className="mt-5 text-base text-gray-200 sm:text-lg md:text-2xl">{heroSubheading}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-start lg:justify-end">
              <Link
                href={heroCtaHref}
                className="inline-flex items-center justify-center rounded-md border border-transparent bg-red-600 px-8 py-3 text-base font-medium text-white shadow transition hover:bg-red-500 md:px-10 md:py-4 md:text-lg"
              >
                {heroCtaLabel}
              </Link>
              <Link
                href="/learn"
                className="inline-flex items-center justify-center rounded-md border border-transparent bg-red-100 px-8 py-3 text-base font-medium text-red-700 transition hover:bg-red-50 hover:text-red-600 md:px-10 md:py-4 md:text-lg"
              >
                Find out more
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Join the movement today.
            </h2>
            <p className="mt-4 text-xl leading-7 text-gray-500">
              Together, we can help free political prisoners and prevent more from being detained.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <article className="rounded-lg bg-white p-8 shadow-sm ring-1 ring-gray-100">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-teal-500 text-white">
                <span className="text-lg font-bold">L</span>
              </div>
              <h3 className="mt-6 text-2xl font-extrabold text-gray-900">{learnHeading}</h3>
              <p className="mt-3 text-lg text-gray-500">{learnBody}</p>
              <Link
                href="/learn"
                className="mt-6 inline-flex items-center text-base font-medium text-red-600 hover:text-red-500"
              >
                Go to Learn
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </Link>
            </article>

            <article className="rounded-lg bg-white p-8 shadow-sm ring-1 ring-gray-100">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-yellow-500 text-white">
                <span className="text-lg font-bold">A</span>
              </div>
              <h3 className="mt-6 text-2xl font-extrabold text-gray-900">{actHeading}</h3>
              <p className="mt-3 text-lg text-gray-500">{actBody}</p>
              <Link
                href="/act"
                className="mt-6 inline-flex items-center text-base font-medium text-red-600 hover:text-red-500"
              >
                Go to Act
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </Link>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
