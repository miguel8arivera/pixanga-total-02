import { useCallback, useEffect, useState } from 'react'

export type Resource<T> =
  | { status: 'loading' }
  | { status: 'error'; retry: () => void }
  | { status: 'ready'; data: T }

/** Loads data once on mount. `load` must keep the same identity between renders. */
export function useResource<T>(load: (signal: AbortSignal) => Promise<T>): Resource<T> {
  const [attempt, setAttempt] = useState(0)
  const [resource, setResource] = useState<Resource<T>>({ status: 'loading' })

  const retry = useCallback(() => {
    setResource({ status: 'loading' })
    setAttempt((n) => n + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setResource({ status: 'ready', data })
      },
      (error: unknown) => {
        if (controller.signal.aborted) return
        console.error(error)
        setResource({ status: 'error', retry })
      },
    )
    return () => controller.abort()
  }, [load, attempt, retry])

  return resource
}
