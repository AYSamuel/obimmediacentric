import {getPublishedId, type SlugIsUniqueValidator} from 'sanity'
import {API_VERSION} from './constants'

/**
 * Slug uniqueness across the given document types, excluding every version of the document being
 * edited (published, draft and release versions) so it never collides with itself.
 *
 * Sections and pages share one list because both live at the top level of the URL: a section
 * called "about" would otherwise shadow the About page.
 */
export function isUniqueAmong(types: string[]): SlugIsUniqueValidator {
  return async (slug, context) => {
    const {document, getClient} = context
    if (!document?._id || !slug) return true

    const client = getClient({apiVersion: API_VERSION}).withConfig({perspective: 'raw'})
    return client.fetch<boolean>(
      `!defined(*[
        _type in $types &&
        slug.current == $slug &&
        !sanity::versionOf($published)
      ][0]._id)`,
      {types, slug, published: getPublishedId(document._id)},
    )
  }
}
