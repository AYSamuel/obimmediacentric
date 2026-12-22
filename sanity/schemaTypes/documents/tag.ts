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
    // docs/content-model.md specifies tag slugs as unique but not locked.
    slugField({source: 'title', uniqueAmong: ['tag'], lockAfterPublish: false}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'slug.current'},
  },
})
