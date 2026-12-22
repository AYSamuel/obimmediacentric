import {defineArrayMember, defineField, defineType} from 'sanity'
import {slugField} from '../../lib/fields'

export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    slugField({source: 'name', uniqueAmong: ['author'], lockAfterPublish: true}),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'captionedImage',
      validation: (rule) =>
        rule
          .custom((photo: {asset?: unknown} | undefined) =>
            photo?.asset ? true : 'Add a photo: author pages and Google News both want one.',
          )
          .warning(),
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      description: 'For example Editor-in-Chief or Correspondent.',
    }),
    defineField({
      name: 'bio',
      title: 'Short bio',
      type: 'text',
      rows: 4,
      description: 'One paragraph.',
      validation: (rule) => rule.max(400),
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      of: [defineArrayMember({type: 'socialLink'})],
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'role', media: 'photo.asset'},
  },
})
