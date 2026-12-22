import {defineField} from 'sanity'
import {LockedSlugInput} from '../components/LockedSlugInput'
import {isUniqueAmong} from './slug'

interface SlugFieldOptions {
  source: string
  /** Document types whose slugs must not collide with this one. */
  uniqueAmong: string[]
  /** Lock the slug once the document has been published. */
  lockAfterPublish: boolean
  description?: string
}

const LOCK_NOTE =
  'Locked after the first publish so links people have already shared keep working.'

export function slugField({source, uniqueAmong, lockAfterPublish, description}: SlugFieldOptions) {
  return defineField({
    name: 'slug',
    title: 'Slug',
    type: 'slug',
    description: [description, lockAfterPublish ? LOCK_NOTE : undefined]
      .filter(Boolean)
      .join(' '),
    options: {source, maxLength: 96, isUnique: isUniqueAmong(uniqueAmong)},
    validation: (rule) => rule.required(),
    components: lockAfterPublish ? {input: LockedSlugInput} : undefined,
  })
}
