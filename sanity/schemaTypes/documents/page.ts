import {defineField, defineType} from 'sanity'
import {slugField} from '../../lib/fields'

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    slugField({
      source: 'title',
      uniqueAmong: ['section', 'page'],
      lockAfterPublish: true,
      description: 'The web address of the page, for example about or privacy.',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'blockContent',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Search description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(155),
    }),
  ],
  preview: {
    select: {title: 'title', slug: 'slug.current'},
    prepare: ({title, slug}) => ({
      title: title || 'Untitled page',
      subtitle: slug ? `/${slug}/` : undefined,
    }),
  },
})
