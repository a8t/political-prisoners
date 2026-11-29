import type { GlobalConfig } from 'payload'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Homepage',
  admin: {
    description: 'Hero and Learn / Act section copy on the homepage.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heroHeading',
      type: 'text',
      label: 'Hero heading',
      required: true,
      defaultValue: 'Set Them Free',
    },
    {
      name: 'heroSubheading',
      type: 'textarea',
      label: 'Hero supporting text',
      defaultValue: 'Join the campaign to free all political prisoners in the Philippines.',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Hero image',
    },
    {
      name: 'heroCtaLabel',
      type: 'text',
      label: 'Hero button label',
      defaultValue: 'Take action',
    },
    {
      name: 'heroCtaHref',
      type: 'text',
      label: 'Hero button link',
      defaultValue: '/act',
    },
    {
      name: 'learnHeading',
      type: 'text',
      label: 'Learn section heading',
      defaultValue: 'Learn',
    },
    {
      name: 'learnBody',
      type: 'textarea',
      label: 'Learn section text',
      defaultValue: 'Meet the political prisoners and understand why we demand their release.',
    },
    {
      name: 'actHeading',
      type: 'text',
      label: 'Act section heading',
      defaultValue: 'Act',
    },
    {
      name: 'actBody',
      type: 'textarea',
      label: 'Act section text',
      defaultValue: 'Adopt a prisoner, write letters, join the campaign, and share resources.',
    },
  ],
}
