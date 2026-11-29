import type { Block } from 'payload'

export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: 'Hero', plural: 'Heroes' },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      required: true,
    },
    {
      name: 'subheading',
      type: 'textarea',
      label: 'Supporting text',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Background / hero image',
    },
    {
      name: 'ctaLabel',
      type: 'text',
      label: 'Button label',
    },
    {
      name: 'ctaHref',
      type: 'text',
      label: 'Button link',
    },
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: { singular: 'Rich text', plural: 'Rich text' },
  fields: [
    {
      name: 'body',
      type: 'richText',
      label: 'Content',
      required: true,
    },
  ],
}

export const CtaBlock: Block = {
  slug: 'cta',
  labels: { singular: 'Call to action', plural: 'Calls to action' },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      required: true,
    },
    {
      name: 'body',
      type: 'textarea',
      label: 'Supporting text',
    },
    {
      name: 'buttonLabel',
      type: 'text',
      label: 'Button label',
      required: true,
    },
    {
      name: 'buttonHref',
      type: 'text',
      label: 'Button link',
      required: true,
    },
  ],
}

export const ImageWithCaptionBlock: Block = {
  slug: 'imageWithCaption',
  labels: { singular: 'Image with caption', plural: 'Images with caption' },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
      required: true,
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Caption',
    },
  ],
}

export const CardGridBlock: Block = {
  slug: 'cardGrid',
  labels: { singular: 'Card grid', plural: 'Card grids' },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Section heading',
    },
    {
      name: 'cards',
      type: 'array',
      label: 'Cards',
      labels: { singular: 'Card', plural: 'Cards' },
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
          label: 'Body',
        },
        {
          name: 'href',
          type: 'text',
          label: 'Link',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Image',
        },
      ],
    },
  ],
}

export const pageLayoutBlocks = [HeroBlock, RichTextBlock, CtaBlock, ImageWithCaptionBlock, CardGridBlock]
