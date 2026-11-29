import type { GlobalConfig } from 'payload'

export const ActPage: GlobalConfig = {
  slug: 'act-page',
  label: 'Act page',
  admin: {
    description: 'Campaign action cards and intro on the Act page.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Page heading',
      required: true,
      defaultValue: 'Act',
    },
    {
      name: 'intro',
      type: 'textarea',
      label: 'Intro',
      defaultValue: 'There are many ways to support political prisoners. Choose an action below.',
    },
    {
      name: 'actions',
      type: 'array',
      label: 'Actions',
      labels: { singular: 'Action', plural: 'Actions' },
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          required: true,
        },
        {
          name: 'body',
          type: 'textarea',
          label: 'Description',
        },
        {
          name: 'href',
          type: 'text',
          label: 'Link',
          required: true,
        },
        {
          name: 'buttonLabel',
          type: 'text',
          label: 'Button label',
          defaultValue: 'Get started',
        },
      ],
      defaultValue: [
        {
          title: 'Adopt a prisoner',
          body: 'Commit to supporting one political prisoner through letters, advocacy, and solidarity.',
          href: '/adopt',
          buttonLabel: 'Adopt',
        },
        {
          title: 'Write',
          body: 'Send letters to officials and embassies using our templates.',
          href: '/write',
          buttonLabel: 'Write',
        },
        {
          title: 'Join',
          body: 'Get involved with ICHRP Canada and the campaign.',
          href: '/join',
          buttonLabel: 'Join',
        },
        {
          title: 'Resources',
          body: 'Download briefing documents and letter templates.',
          href: '/resources',
          buttonLabel: 'Browse',
        },
      ],
    },
  ],
}
