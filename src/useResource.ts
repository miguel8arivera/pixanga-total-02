import { useCallback, useEffect, useState } from 'react'

export type Resource<T> =
  | { status: 'loading' }
  | { status: 'error'; retry: () => void }
  | { status: 'ready'; data: T; reload: () => void }

/** Loads data on mount; `reload` keeps the current data on screen meanwhile. `load` must keep the same identity between renders. */
export function useResource<T>(load: (signal: AbortSignal) => Promise<T>): Resource<T> {
  const [attempt, setAttempt] = useState(0)
  const [resource, setResource] = useState<Resource<T>>({ status: 'loading' })

  const retry = useCallback(() => {
    setResource({ status: 'loading' })
    setAttempt((n) => n + 1)
  }, [])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setResource({ status: 'ready', data, reload })
      },
      (error: unknown) => {
        if (controller.signal.aborted) return
        console.error(error)
        setResource({ status: 'error', retry })
      },
    )
    return () => controller.abort()
  }, [load, attempt, retry, reload])

  return resource
}
