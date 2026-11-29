import type { CollectionConfig } from 'payload'

export const Sectors: CollectionConfig = {
  slug: 'sectors',
  labels: {
    singular: 'Sector',
    plural: 'Sectors',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'updatedAt'],
    description: 'Groups used to filter prisoners (for example Nursing Mother, Peace consultant).',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Name',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'URL slug',
      required: true,
      unique: true,
      admin: {
        description: 'Short ID used in filters and URLs (lowercase, hyphens).',
      },
    },
  ],
}
