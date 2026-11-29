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
    <div className="page">
      <h1>Resources</h1>
      <p className="lede">
        Briefings, letter templates, and profile sheets. Upload files in the Media library, then add
        them here in the Resources collection.
      </p>

      {!resources.length ? (
        <p className="muted">No resources published yet.</p>
      ) : (
        <ul className="list">
          {resources.map((resource) => {
            const fileUrl =
              resource.file && typeof resource.file === 'object' ? resource.file.url : null
            return (
              <li key={resource.id}>
                <span className="badge">{CATEGORY_LABELS[resource.category] || resource.category}</span>
                <strong>{resource.title}</strong>
                {resource.description ? <p className="muted">{resource.description}</p> : null}
                {fileUrl ? (
                  <p className="cta-row">
                    <a className="button-secondary" href={fileUrl}>
                      Download
                    </a>
                  </p>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
