import { useEffect } from 'react'

// Marks every [data-reveal] element with data-shown the first time it scrolls into view.
// The hiding styles only apply once html[data-reveal-ready] is set, so if this never runs
// the page is simply visible.
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Anything already scrolled past is shown too, so jumping down the page leaves no gaps.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue
          entry.target.setAttribute('data-shown', '')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    document.documentElement.setAttribute('data-reveal-ready', '')
    return () => observer.disconnect()
  }, [])
}
