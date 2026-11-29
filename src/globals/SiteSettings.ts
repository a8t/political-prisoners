import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: {
    description: 'Site-wide title, SEO defaults, partner logos, and footer copy.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteTitle',
      type: 'text',
      label: 'Site title',
      required: true,
      defaultValue: 'Set Them Free',
    },
    {
      name: 'tagline',
      type: 'text',
      label: 'Tagline',
      defaultValue: 'Free all political prisoners',
    },
    {
      name: 'defaultSeoDescription',
      type: 'textarea',
      label: 'Default SEO description',
    },
    {
      name: 'defaultOgImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Default share image',
    },
    {
      name: 'contactEmail',
      type: 'email',
      label: 'Contact email',
    },
    {
      name: 'footerBlurb',
      type: 'textarea',
      label: 'Footer blurb',
    },
    {
      name: 'partnerLogos',
      type: 'array',
      label: 'Partner logos',
      labels: { singular: 'Partner', plural: 'Partners' },
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Partner name',
          required: true,
        },
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
          label: 'Logo',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          label: 'Website',
        },
      ],
    },
  ],
}
