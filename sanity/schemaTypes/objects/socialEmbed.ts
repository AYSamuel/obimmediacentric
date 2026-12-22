import {defineField, defineType} from 'sanity'

export const socialEmbed = defineType({
  name: 'socialEmbed',
  title: 'Social post',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'Post link',
      type: 'url',
      description: 'Paste the link to an X, Instagram or TikTok post.',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {url: 'url'},
    prepare: ({url}) => ({title: 'Social post', subtitle: url}),
  },
})
