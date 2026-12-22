import {useEffect, useState} from 'react'
import {getPublishedId, useClient, useFormValue, type SlugInputProps} from 'sanity'
import {API_VERSION} from '../lib/constants'

/**
 * Slug input that becomes read-only once a published version of the document exists, so a shared
 * link never dies when a headline changes.
 *
 * Why a component and not a `readOnly` callback: `readOnly` callbacks are synchronous and only see
 * the form value, so they cannot ask whether a published version exists. Under content releases
 * the draft's `_id` prefix no longer answers that either. We resolve the published ID with
 * `getPublishedId` (which strips `drafts.` and `versions.<release>.` prefixes) and ask the dataset
 * whether that document exists, then keep listening so the field locks the moment it is published.
 *
 * Until the first answer arrives the field is locked: briefly locking a new slug is harmless,
 * briefly unlocking a published one is not.
 */
export function LockedSlugInput(props: SlugInputProps) {
  const documentId = useFormValue(['_id']) as string | undefined
  const client = useClient({apiVersion: API_VERSION})
  const [isPublished, setIsPublished] = useState<boolean | null>(null)

  useEffect(() => {
    if (!documentId) {
      setIsPublished(false)
      return undefined
    }

    const publishedId = getPublishedId(documentId)
    const raw = client.withConfig({perspective: 'raw'})
    let active = true
    // Listener events can trigger overlapping checks; only the newest one may set state.
    let latestRequest = 0

    const check = () => {
      const request = ++latestRequest
      return raw
        .fetch<boolean>('defined(*[_id == $id][0]._id)', {id: publishedId})
        .then((result) => {
          if (active && request === latestRequest) setIsPublished(result)
        })
        .catch((error: unknown) => {
          // Keep the previous answer (locked if there was none) rather than unlocking on failure.
          console.error('Could not check whether this document is published', error)
        })
    }

    void check()
    const subscription = raw
      .listen('*[_id == $id]', {id: publishedId}, {includeResult: false, visibility: 'query'})
      .subscribe({
        next: () => void check(),
        error: (error: unknown) => console.error('Slug lock listener failed', error),
      })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [client, documentId])

  const locked = isPublished !== false
  return props.renderDefault({...props, readOnly: props.readOnly || locked})
}
