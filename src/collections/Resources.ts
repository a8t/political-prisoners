import type { CollectionConfig } from 'payload'

export const Resources: CollectionConfig = {
  slug: 'resources',
  labels: {
    singular: 'Resource',
    plural: 'Resources',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'sortOrder', 'updatedAt'],
    description: 'Downloadable briefing docs, letter templates, and profile sheets.',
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
      name: 'description',
      type: 'textarea',
      label: 'Description',
    },
    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      label: 'File',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      label: 'Category',
      required: true,
      options: [
        { label: 'Briefing', value: 'briefing' },
        { label: 'Letter template', value: 'letter-template' },
        { label: 'Profile', value: 'profile' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'sortOrder',
      type: 'number',
      label: 'Sort order',
      defaultValue: 0,
      admin: {
        description: 'Lower numbers appear first on the Resources page.',
      },
    },
  ],
}
