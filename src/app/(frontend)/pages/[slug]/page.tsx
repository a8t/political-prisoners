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
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="border-b border-gray-200 pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            {page.title}
          </h1>
        </header>
        <p className="mt-6 text-base text-gray-500">
          CMS page scaffold. Layout blocks ({page.layout?.length || 0}) will render here in a later
          pass.
        </p>
      </div>
    )
  } catch {
    notFound()
  }
}
