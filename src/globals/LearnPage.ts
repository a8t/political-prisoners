import type { GlobalConfig } from 'payload'

export const LearnPage: GlobalConfig = {
  slug: 'learn-page',
  label: 'Learn page',
  admin: {
    description: 'Intro copy for the Learn page (prisoner lists still come from the Prisoners collection).',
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
      defaultValue: 'Learn',
    },
    {
      name: 'intro',
      type: 'textarea',
      label: 'Intro',
      defaultValue:
        'These are some of the political prisoners in the Philippines. Featured stories and priority-release cases appear first.',
    },
    {
      name: 'featuredHeading',
      type: 'text',
      label: 'Featured section heading',
      defaultValue: 'Featured stories',
    },
    {
      name: 'priorityHeading',
      type: 'text',
      label: 'Priority release heading',
      defaultValue: 'Priority for urgent release',
    },
    {
      name: 'allHeading',
      type: 'text',
      label: 'All prisoners heading',
      defaultValue: 'All political prisoners',
    },
  ],
}
