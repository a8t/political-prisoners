import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Editor',
    plural: 'Editors',
  },
  admin: {
    useAsTitle: 'email',
    description: 'People who can sign in to the admin panel to update content.',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Display name',
    },
  ],
}
