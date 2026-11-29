import type { GlobalConfig } from 'payload'

const linkFields = [
  {
    name: 'label',
    type: 'text' as const,
    label: 'Label',
    required: true,
  },
  {
    name: 'href',
    type: 'text' as const,
    label: 'Link',
    required: true,
    admin: {
      description: 'Path on this site (for example /learn) or a full URL.',
    },
  },
]

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Navigation',
  admin: {
    description: 'Main menu and footer links.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'main',
      type: 'array',
      label: 'Main menu',
      labels: { singular: 'Link', plural: 'Links' },
      fields: linkFields,
    },
    {
      name: 'footer',
      type: 'array',
      label: 'Footer links',
      labels: { singular: 'Link', plural: 'Links' },
      fields: linkFields,
    },
  ],
}
