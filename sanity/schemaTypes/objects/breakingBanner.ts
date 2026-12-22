import {defineField, defineType} from 'sanity'

export const breakingBanner = defineType({
  name: 'breakingBanner',
  title: 'Breaking news banner',
  type: 'object',
  fields: [
    defineField({
      name: 'enabled',
      title: 'Show the banner',
      type: 'boolean',
      description: 'Turn on to show the banner across the top of every page.',
      initialValue: false,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'text',
      title: 'Banner text',
      type: 'string',
      validation: (rule) =>
        rule.max(120).custom((text, context) => {
          const parent = context.parent as {enabled?: boolean} | undefined
          return parent?.enabled && !text?.trim()
            ? 'Add the banner text, or turn the banner off.'
            : true
        }),
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'url',
      description: 'Optional. Where the banner goes when tapped, usually the story.',
    }),
  ],
  preview: {
    select: {enabled: 'enabled', text: 'text'},
    prepare: ({enabled, text}) => ({
      title: text || 'Breaking news banner',
      subtitle: enabled ? 'On' : 'Off',
    }),
  },
})
