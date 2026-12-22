import {defineArrayMember, defineType} from 'sanity'

/**
 * Article and page body. h1 is deliberately absent: the headline is the only h1 on the page.
 * Tables are deliberately absent; see docs/content-model.md.
 */
export const blockContent = defineType({
  name: 'blockContent',
  title: 'Body',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Subheading', value: 'h2'},
        {title: 'Small subheading', value: 'h3'},
        {title: 'Quote', value: 'blockquote'},
      ],
      lists: [
        {title: 'Bullets', value: 'bullet'},
        {title: 'Numbered', value: 'number'},
      ],
      marks: {
        decorators: [
          {title: 'Bold', value: 'strong'},
          {title: 'Italic', value: 'em'},
        ],
        annotations: [
          {
            name: 'link',
            title: 'Link',
            type: 'object',
            fields: [
              {
                name: 'href',
                title: 'Link',
                type: 'url',
                validation: (rule) =>
                  rule.required().uri({scheme: ['http', 'https', 'mailto', 'tel']}),
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({type: 'captionedImage'}),
    defineArrayMember({type: 'pullQuote'}),
    defineArrayMember({type: 'videoEmbed'}),
    defineArrayMember({type: 'socialEmbed'}),
  ],
})
