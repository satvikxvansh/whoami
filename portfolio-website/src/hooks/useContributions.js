import { useEffect, useState } from 'react'

// Public contribution counts, read from a free third-party service because GitHub's own
// API needs a token. Status is 'loading', 'ready' or 'failed'.
export function useContributions(handle) {
  const [state, setState] = useState({ status: 'loading' })

  useEffect(() => {
    const key = `contributions:${handle}`
    const controller = new AbortController()
    const load = async () => {
      let data
      try {
        data = JSON.parse(sessionStorage.getItem(key))
      } catch {
        // Unreadable cache: fetch again.
      }
      if (!data) {
        const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${handle}?y=last`, {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
        })
        if (!res.ok) throw new Error(`contributions: ${res.status}`)
        data = await res.json()
        try {
          sessionStorage.setItem(key, JSON.stringify(data))
        } catch {
          // No storage, no cache.
        }
      }
      setState({ status: 'ready', total: data.total.lastYear, days: data.contributions })
    }
    load().catch(() => {
      if (!controller.signal.aborted) setState({ status: 'failed' })
    })
    return () => controller.abort()
  }, [handle])

  return state
}
