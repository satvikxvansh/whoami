import { useCallback, useState } from 'react'
import { flushSync } from 'react-dom'
import { reducedMotion } from '../lib/say'

const root = document.documentElement

function apply(dark) {
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#131211' : '#f5f3ee')
}

export function useTheme() {
  // index.html sets the class before first paint; this only reads it.
  const [dark, setDark] = useState(() => root.classList.contains('dark'))

  const toggle = useCallback(() => {
    const next = !root.classList.contains('dark')
    const change = () => {
      apply(next)
      flushSync(() => setDark(next))
    }
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
    if (!document.startViewTransition || reducedMotion()) return change()

    // Wipe the new theme outwards from the mascot.
    const x = window.innerWidth / 2
    const radius = Math.hypot(x, window.innerHeight)
    root.classList.add('theme-wipe')
    const transition = document.startViewTransition(change)
    transition.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0 at ${x}px 34px)`, `circle(${radius}px at ${x}px 34px)`] },
          { duration: 750, easing: 'cubic-bezier(.4, 0, .1, 1)', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {})
    transition.finished.finally(() => root.classList.remove('theme-wipe'))
  }, [])

  return [dark, toggle]
}
