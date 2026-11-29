import type { CollectionConfig } from 'payload'

import { pageLayoutBlocks } from '../blocks'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: 'Page',
    plural: 'Pages',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    description:
      'Extra landing pages managed in the CMS. Core campaign URLs (Learn, Act, Adopt, …) are fixed in the site code.',
  },
  versions: {
    drafts: true,
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'URL slug',
      required: true,
      unique: true,
      index: true,
      admin: {
        description: 'Appears as /pages/your-slug',
      },
    },
    {
      name: 'seo',
      type: 'group',
      label: 'Search / social preview',
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'SEO title',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'SEO description',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Share image',
        },
      ],
    },
    {
      name: 'layout',
      type: 'blocks',
      label: 'Page content',
      blocks: pageLayoutBlocks,
    },
  ],
}
