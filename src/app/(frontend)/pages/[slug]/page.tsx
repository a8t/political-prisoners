import { notFound } from 'next/navigation'
import React from 'react'

import { getPayloadClient } from '@/lib/payload'

type Args = {
  params: Promise<{ slug: string }>
}

export default async function CmsPageRoute({ params }: Args) {
  const { slug } = await params

  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'pages',
      depth: 1,
      limit: 1,
      where: {
        slug: { equals: slug },
      },
    })

    const page = result.docs[0]
    if (!page) notFound()

    return (
      <div className="page">
        <h1>{page.title}</h1>
        <p className="muted">
          CMS page scaffold. Layout blocks ({page.layout?.length || 0}) will render here in a later
          pass.
        </p>
      </div>
    )
  } catch {
    notFound()
  }
}
