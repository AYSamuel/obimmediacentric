import {defineField, defineType} from 'sanity'

export const captionedImage = defineType({
  name: 'captionedImage',
  title: 'Image',
  type: 'object',
  fields: [
    defineField({
      name: 'asset',
      title: 'Image',
      type: 'image',
      description: 'Use the crop and focus tools so faces are never cut off on small screens.',
      // Hotspot lets the publisher control cropping; without it every responsive crop is a
      // centre crop and heads get cut off.
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description:
        'Describe what the photo shows for readers who cannot see it. Required before publishing.',
      validation: (rule) => rule.required().error('Alt text is required before publishing.'),
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
    }),
    defineField({
      name: 'credit',
      title: 'Credit',
      type: 'string',
      description: 'Leave empty to credit the publication.',
    }),
  ],
  preview: {
    select: {title: 'caption', subtitle: 'alt', media: 'asset'},
    prepare: ({title, subtitle, media}) => ({
      title: title || subtitle || 'Image',
      subtitle: title ? subtitle : undefined,
      media,
    }),
  },
})
