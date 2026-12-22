import {defineField, defineType} from 'sanity'
import {SOCIAL_PLATFORMS} from '../../lib/constants'

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Social link',
  type: 'object',
  fields: [
    defineField({
      name: 'platform',
      title: 'Platform',
      type: 'string',
      // Closed list so the site always has an icon for whatever is chosen.
      options: {list: SOCIAL_PLATFORMS},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Link',
      type: 'url',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {platform: 'platform', url: 'url'},
    prepare: ({platform, url}) => ({
      title: SOCIAL_PLATFORMS.find((p) => p.value === platform)?.title ?? 'Social link',
      subtitle: url,
    }),
  },
})
