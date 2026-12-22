import {defineArrayMember, defineField, defineType} from 'sanity'
import {slugField} from '../../lib/fields'

export const article = defineType({
  name: 'article',
  title: 'Article',
  type: 'document',
  fieldsets: [
    {
      name: 'corrections',
      title: 'Corrections',
      description: 'Only for a material correction after the story is published.',
      options: {collapsible: true, collapsed: true},
    },
    {
      name: 'seo',
      title: 'Search and sharing',
      description: 'Optional. Leave empty to use the headline and standfirst.',
      options: {collapsible: true, collapsed: true},
    },
  ],
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (rule) => rule.required().max(120),
    }),
    slugField({
      source: 'headline',
      uniqueAmong: ['article'],
      lockAfterPublish: true,
      description: 'The web address of the story. Generated from the headline.',
    }),
    defineField({
      name: 'standfirst',
      title: 'Standfirst',
      type: 'text',
      rows: 2,
      description: 'One sentence summing up the story. Shown under the headline and on story cards.',
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'blockContent',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featuredImage',
      title: 'Featured image',
      type: 'captionedImage',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'section',
      title: 'Section',
      type: 'reference',
      to: [{type: 'section'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'tag'}]})],
      validation: (rule) => rule.max(6).unique(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{type: 'author'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'audio',
      title: 'Audio',
      type: 'audioClip',
      description: 'Optional. An audio segment to play with the story.',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publish date',
      type: 'datetime',
      description: 'Shown on the story. Change it to date a story earlier or later.',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Homepage lead',
      type: 'boolean',
      description: 'Turn on to pin this story as the lead on the homepage.',
      initialValue: false,
    }),
    defineField({
      name: 'updatedAt',
      title: 'Corrected at',
      type: 'datetime',
      fieldset: 'corrections',
      description: 'Set this when you make a material correction. Small fixes do not need it.',
    }),
    defineField({
      name: 'correctionNote',
      title: 'Correction note',
      type: 'text',
      rows: 3,
      fieldset: 'corrections',
      description: 'Shown to readers on the story. Say what was wrong and what changed.',
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: 'seoTitle',
      title: 'Search title',
      type: 'string',
      fieldset: 'seo',
      validation: (rule) => rule.max(60),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Search description',
      type: 'text',
      rows: 3,
      fieldset: 'seo',
      validation: (rule) => rule.max(155),
    }),
  ],
  orderings: [
    {
      title: 'Publish date, newest first',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
    {
      title: 'Publish date, oldest first',
      name: 'publishedAtAsc',
      by: [{field: 'publishedAt', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'headline',
      section: 'section.title',
      publishedAt: 'publishedAt',
      media: 'featuredImage.image',
    },
    prepare: ({title, section, publishedAt, media}) => {
      const date = publishedAt
        ? new Date(publishedAt).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })
        : undefined
      return {
        title: title || 'Untitled article',
        subtitle: [section, date].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
