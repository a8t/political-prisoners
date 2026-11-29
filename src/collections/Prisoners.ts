import type { CollectionConfig } from 'payload'

export const Prisoners: CollectionConfig = {
  slug: 'prisoners',
  labels: {
    singular: 'Prisoner',
    plural: 'Prisoners',
  },
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['fullName', 'caseStatus', 'priorityRelease', 'featured', 'detentionCenter'],
    description: 'People currently or formerly detained. This is the main list organizers update.',
    listSearchableFields: ['fullName', 'firstName', 'lastName', 'charges', 'detentionCenter'],
  },
  versions: {
    drafts: true,
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identity',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'firstName',
                  type: 'text',
                  label: 'First name',
                  required: true,
                  admin: { width: '33%' },
                },
                {
                  name: 'middleName',
                  type: 'text',
                  label: 'Middle name',
                  admin: { width: '33%' },
                },
                {
                  name: 'lastName',
                  type: 'text',
                  label: 'Last name',
                  required: true,
                  admin: { width: '33%' },
                },
              ],
            },
            {
              name: 'fullName',
              type: 'text',
              label: 'Full name',
              required: true,
              admin: {
                description: 'Shown on the public site. Usually “First Last”.',
              },
            },
            {
              name: 'slug',
              type: 'text',
              label: 'Profile URL slug',
              unique: true,
              index: true,
              admin: {
                description: 'Optional. Used later for /learn/[slug] profile pages.',
              },
            },
            {
              name: 'photo',
              type: 'upload',
              relationTo: 'media',
              label: 'Photo',
            },
            {
              name: 'gender',
              type: 'select',
              label: 'Gender',
              options: [
                { label: 'Woman', value: 'woman' },
                { label: 'Man', value: 'man' },
                { label: 'Non-binary / other', value: 'other' },
                { label: 'Not specified', value: 'unspecified' },
              ],
            },
            {
              name: 'ageBracket',
              type: 'select',
              label: 'Age group',
              options: [
                { label: 'Youth', value: 'youth' },
                { label: 'Adult', value: 'adult' },
                { label: 'Elderly', value: 'elderly' },
              ],
            },
          ],
        },
        {
          label: 'Story',
          fields: [
            {
              name: 'summary',
              type: 'textarea',
              label: 'Short summary',
              admin: {
                description: 'One or two sentences for featured cards and list previews.',
              },
            },
            {
              name: 'biography',
              type: 'richText',
              label: 'Biography / story',
            },
          ],
        },
        {
          label: 'Case details',
          fields: [
            {
              name: 'dateOfArrest',
              type: 'date',
              label: 'Date of arrest',
              admin: {
                date: { pickerAppearance: 'dayOnly' },
              },
            },
            {
              name: 'charges',
              type: 'textarea',
              label: 'Charges',
            },
            {
              name: 'detentionCenter',
              type: 'text',
              label: 'Detention center',
            },
            {
              name: 'detentionPosition',
              type: 'text',
              label: 'Position / role while detained',
            },
            {
              name: 'arrestPlace',
              type: 'text',
              label: 'Place of arrest',
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'cityDetained',
                  type: 'text',
                  label: 'City',
                  admin: { width: '33%' },
                },
                {
                  name: 'provinceDetained',
                  type: 'text',
                  label: 'Province',
                  admin: { width: '33%' },
                },
                {
                  name: 'regionDetained',
                  type: 'text',
                  label: 'Region',
                  admin: { width: '33%' },
                },
              ],
            },
            {
              name: 'organizationalAffiliation',
              type: 'text',
              label: 'Organizational affiliation',
            },
            {
              name: 'sectors',
              type: 'relationship',
              relationTo: 'sectors',
              hasMany: true,
              label: 'Sectors',
            },
            {
              name: 'profileSheet',
              type: 'upload',
              relationTo: 'media',
              label: 'One-page profile (PDF)',
              filterOptions: {
                mimeType: { contains: 'pdf' },
              },
            },
          ],
        },
        {
          label: 'Flags & status',
          fields: [
            {
              name: 'caseStatus',
              type: 'select',
              label: 'Case status',
              required: true,
              defaultValue: 'detained',
              options: [
                { label: 'Detained', value: 'detained' },
                { label: 'Released', value: 'released' },
                { label: 'Unknown', value: 'unknown' },
              ],
              admin: {
                description: 'Whether this person is still detained. (Separate from draft/publish.)',
              },
            },
            {
              name: 'releasedAt',
              type: 'date',
              label: 'Release date',
              admin: {
                condition: (_, siblingData) => siblingData?.caseStatus === 'released',
                date: { pickerAppearance: 'dayOnly' },
              },
            },
            {
              name: 'priorityRelease',
              type: 'checkbox',
              label: 'Priority for urgent release',
              defaultValue: false,
            },
            {
              name: 'featured',
              type: 'checkbox',
              label: 'Featured on Learn / homepage',
              defaultValue: false,
            },
            {
              name: 'featuredOrder',
              type: 'number',
              label: 'Featured sort order',
              admin: {
                condition: (_, siblingData) => Boolean(siblingData?.featured),
                description: 'Lower numbers appear first.',
              },
            },
            {
              name: 'adoptable',
              type: 'checkbox',
              label: 'Show in Adopt a Prisoner picker',
              defaultValue: true,
            },
          ],
        },
      ],
    },
  ],
}
