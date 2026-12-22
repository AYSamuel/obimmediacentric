import {defineField, defineType} from 'sanity'
import {slugField} from '../../lib/fields'

export const tag = defineType({
  name: 'tag',
  title: 'Tag',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    slugField({source: 'title', uniqueAmong: ['tag'], lockAfterPublish: true}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'slug.current'},
  },
})
