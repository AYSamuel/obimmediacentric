import {useEffect, useState} from 'react'
import {
  getPublishedId,
  getVersionFromId,
  isVersionId,
  useDocumentStore,
  useFormValue,
  type SlugInputProps,
} from 'sanity'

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
 * Published badge reads. Passing the release name when the form is editing a release version
 * keys the stream the way the form's own pair is keyed, so the form's connection is reused
 * rather than a second one opened. Sanity names it as the supported replacement for the internal
 * `useEditState`. `useDocumentStore` is beta.
 *
 * Until the store answers, the field is locked: briefly locking a new slug is harmless, briefly
 * unlocking a published one is not. If the store fails, the field stays locked and says so, so
 * the publisher knows a reload fixes it instead of facing a greyed-out field with no reason.
 */
export function LockedSlugInput(props: SlugInputProps) {
  const documentId = useFormValue(['_id']) as string | undefined
  const documentType = useFormValue(['_type']) as string | undefined
  const documentStore = useDocumentStore()
  const [isPublished, setIsPublished] = useState<boolean | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    // Reset on every document change so one document's answer never carries over to another.
    setIsPublished(null)
    setFailed(false)
    // No document to ask about yet: stay locked, matching "locked until known".
    if (!documentId || !documentType) return undefined

    const version = isVersionId(documentId) ? getVersionFromId(documentId) : undefined
    const subscription = documentStore.pair
      .editState(getPublishedId(documentId), documentType, version)
      .subscribe({
        next: (state) => {
          if (state.ready) setIsPublished(state.published !== null)
        },
        // Keep the previous answer (locked if there was none) rather than unlocking on failure.
        error: (error: unknown) => {
          console.error('Slug lock could not read publish state', error)
          setFailed(true)
        },
      })

    return () => subscription.unsubscribe()
  }, [documentStore, documentId, documentType])

  const locked = isPublished !== false
  const input = props.renderDefault({...props, readOnly: props.readOnly || locked})
  if (!failed) return input
  return (
    <>
      {input}
      <p role="alert">
        Could not check whether this is published. Reload the page to edit the slug.
      </p>
    </>
  )
}
