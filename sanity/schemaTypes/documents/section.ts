import {defineField, defineType} from 'sanity'
import {SECTION_COLOR_KEYS} from '../../lib/constants'
import {slugField} from '../../lib/fields'

export const section = defineType({
  name: 'section',
  title: 'Section',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'notARealType',
      validation: (rule) => rule.required(),
    }),
    // Sections and pages both sit at the top level of the URL, so their slugs must not collide.
    slugField({
      source: 'title',
      uniqueAmong: ['section', 'page'],
      lockAfterPublish: true,
      description: 'The web address of the section.',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Shown at the top of the section page and in search results.',
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'sortOrder',
      title: 'Menu position',
      type: 'number',
      description: 'Lower numbers appear first in the menu.',
      validation: (rule) => rule.required().integer(),
    }),
    defineField({
      name: 'colorKey',
      title: 'Colour',
      type: 'string',
      description: 'The section colour. A new colour needs a developer to add it to the design.',
      // Closed list: each value maps to a --section-* token in tokens.css.
      options: {list: SECTION_COLOR_KEYS},
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [
    {title: 'Menu position', name: 'sortOrderAsc', by: [{field: 'sortOrder', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', sortOrder: 'sortOrder'},
    prepare: ({title, sortOrder}) => ({
      title: title || 'Untitled section',
      subtitle: typeof sortOrder === 'number' ? `Menu position ${sortOrder}` : undefined,
    }),
  },
})
