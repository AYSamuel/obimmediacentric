import {useEffect, useState} from 'react'
import {getPublishedId, useDocumentStore, useFormValue, type SlugInputProps} from 'sanity'

/**
 * Slug input that becomes read-only once a published version of the document exists, so a shared
 * link never dies when a headline changes.
 *
 * Why a component and not a `readOnly` callback: `readOnly` callbacks are synchronous and only see
 * the form value, so they cannot ask whether a published version exists. Under content releases
 * the draft's `_id` prefix no longer answers that either. We resolve the published ID with
 * `getPublishedId` (which strips `drafts.` and `versions.<release>.` prefixes).
 *
 * Why the document store and not our own query and listener: the first version ran a separate
 * `client.listen`, and in the deployed studio it never fired on publish, so the slug stayed
 * editable until a reload. `documentStore.pair.editState` is the stream the studio's own
 * Published badge reads, it reuses the pair connection the form already holds, and Sanity names
 * it as the supported replacement for the internal `useEditState`. `useDocumentStore` is beta.
 *
 * Until the store is ready the field is locked: briefly locking a new slug is harmless, briefly
 * unlocking a published one is not.
 */
export function LockedSlugInput(props: SlugInputProps) {
  const documentId = useFormValue(['_id']) as string | undefined
  const documentType = useFormValue(['_type']) as string | undefined
  const documentStore = useDocumentStore()
  const [isPublished, setIsPublished] = useState<boolean | null>(null)

  useEffect(() => {
    if (!documentId || !documentType) {
      setIsPublished(false)
      return undefined
    }

    const subscription = documentStore.pair
      .editState(getPublishedId(documentId), documentType)
      .subscribe({
        next: (state) => {
          if (state.ready) setIsPublished(state.published !== null)
        },
        // Keep the previous answer (locked if there was none) rather than unlocking on failure.
        error: (error: unknown) => console.error('Slug lock could not read publish state', error),
      })

    return () => subscription.unsubscribe()
  }, [documentStore, documentId, documentType])

  const locked = isPublished !== false
  return props.renderDefault({...props, readOnly: props.readOnly || locked})
}
