import {defineArrayMember, defineField, defineType} from 'sanity'

/** Singleton, registered in sanity.config.ts via document.singletons. Fixed ID `siteSettings`. */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'breakingBanner',
      title: 'Breaking news banner',
      type: 'breakingBanner',
    }),
    defineField({
      name: 'siteName',
      title: 'Site name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      validation: (rule) => rule.max(90),
    }),
    defineField({
      name: 'description',
      title: 'Site description',
      type: 'text',
      rows: 3,
      description: 'Shown in search results for the homepage and any page without its own.',
      validation: (rule) => rule.required().max(155),
    }),
    defineField({
      name: 'defaultShareImage',
      title: 'Default share image',
      type: 'image',
      description: 'Used when a link is shared and the page has no image of its own.',
    }),
    defineField({
      name: 'contactEmail',
      title: 'Contact email',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      of: [defineArrayMember({type: 'socialLink'})],
    }),
    defineField({
      name: 'footerText',
      title: 'Footer text',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {title: 'siteName'},
    prepare: ({title}) => ({title: title || 'Settings'}),
  },
})
