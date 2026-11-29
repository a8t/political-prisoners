import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Media file',
    plural: 'Media',
  },
  admin: {
    description: 'Photos, share images, PDFs, and other uploads used across the site.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Alt text / description',
      required: true,
      admin: {
        description: 'Describe the image for accessibility and SEO. For PDFs, a short file description is fine.',
      },
    },
  ],
  upload: true,
}
