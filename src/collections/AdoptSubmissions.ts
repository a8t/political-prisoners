import type { CollectionConfig } from 'payload'

export const AdoptSubmissions: CollectionConfig = {
  slug: 'adopt-submissions',
  labels: {
    singular: 'Adopt submission',
    plural: 'Adopt submissions',
  },
  admin: {
    useAsTitle: 'contactName',
    defaultColumns: ['contactName', 'contactEmail', 'prisoner', 'createdAt'],
    description: 'Registrations from the public Adopt a Prisoner form. Organizers review these; the public cannot edit them.',
  },
  access: {
    // Public form creates via Local API / custom route with controlled fields.
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'prisoner',
      type: 'relationship',
      relationTo: 'prisoners',
      label: 'Prisoner chosen',
      required: true,
    },
    {
      name: 'contactName',
      type: 'text',
      label: 'Contact name',
      required: true,
    },
    {
      name: 'contactEmail',
      type: 'email',
      label: 'Contact email',
      required: true,
    },
    {
      name: 'contactPhone',
      type: 'text',
      label: 'Phone',
    },
    {
      name: 'organizationName',
      type: 'text',
      label: 'Organization name',
    },
    {
      name: 'organizationType',
      type: 'text',
      label: 'Organization type',
    },
    {
      name: 'city',
      type: 'text',
      label: 'City',
    },
    {
      name: 'province',
      type: 'text',
      label: 'Province / state',
    },
    {
      name: 'country',
      type: 'text',
      label: 'Country',
    },
    {
      name: 'message',
      type: 'textarea',
      label: 'Message / notes',
    },
    {
      name: 'status',
      type: 'select',
      label: 'Follow-up status',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Matched', value: 'matched' },
        { label: 'Closed', value: 'closed' },
      ],
      access: {
        create: () => false,
        update: ({ req }) => Boolean(req.user),
      },
    },
  ],
  timestamps: true,
}
