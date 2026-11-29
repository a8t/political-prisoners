import React from 'react'

import { getPayloadClient } from '@/lib/payload'

const CATEGORY_LABELS: Record<string, string> = {
  briefing: 'Briefing',
  'letter-template': 'Letter template',
  profile: 'Profile',
  other: 'Other',
}

export default async function ResourcesRoute() {
  let resources: {
    id: number | string
    title: string
    description?: string | null
    category: string
    file?: { url?: string | null } | number | null
  }[] = []

  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'resources',
      depth: 1,
      limit: 100,
      sort: 'sortOrder',
    })
    resources = result.docs as typeof resources
  } catch {
    // Empty until uploads exist.
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Resources
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-gray-500">
          Briefings, letter templates, and profile sheets. Upload files in Media, then add them in
          the Resources collection.
        </p>
      </header>

      {!resources.length ? (
        <p className="mt-8 text-base text-gray-500">No resources published yet.</p>
      ) : (
        <ul className="mt-8 divide-y divide-gray-200 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
          {resources.map((resource) => {
            const fileUrl =
              resource.file && typeof resource.file === 'object' ? resource.file.url : null
            return (
              <li
                key={resource.id}
                className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                    {CATEGORY_LABELS[resource.category] || resource.category}
                  </span>
                  <h2 className="mt-2 text-lg font-semibold text-gray-900">{resource.title}</h2>
                  {resource.description ? (
                    <p className="mt-1 text-sm text-gray-500">{resource.description}</p>
                  ) : null}
                </div>
                {fileUrl ? (
                  <a
                    href={fileUrl}
                    className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                  >
                    Download
                  </a>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
