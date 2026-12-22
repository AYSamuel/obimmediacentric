import type {StructureResolver} from 'sanity/structure'

// Articles first: it is the only list touched daily. Settings last, as the registered singleton.
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Articles')
        .id('article')
        .child(
          S.documentTypeList('article')
            .title('Articles')
            .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
        ),
      S.listItem()
        .title('Sections')
        .id('section')
        .child(
          S.documentTypeList('section')
            .title('Sections')
            .defaultOrdering([{field: 'sortOrder', direction: 'asc'}]),
        ),
      S.documentTypeListItem('tag').title('Tags'),
      S.documentTypeListItem('author').title('Authors'),
      S.documentTypeListItem('page').title('Pages'),
      S.divider(),
      S.listItem().singleton('siteSettings').title('Settings'),
    ])
