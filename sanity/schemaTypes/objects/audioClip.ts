import {defineField, defineType} from 'sanity'

export const audioClip = defineType({
  name: 'audioClip',
  title: 'Audio',
  type: 'object',
  fields: [
    defineField({
      name: 'file',
      title: 'Audio file',
      type: 'file',
      options: {accept: 'audio/*'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
    }),
  ],
  preview: {
    select: {title: 'caption', filename: 'file.asset.originalFilename'},
    prepare: ({title, filename}) => ({title: title || filename || 'Audio clip'}),
  },
})
