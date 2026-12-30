import { useEffect, useRef } from 'react'

// A small tag that trails the pointer over anything with a data-label.
export default function CursorLabel() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const move = (e) => {
      const el = ref.current
      if (!el) return
      const label = e.target.closest?.('[data-label]')?.dataset.label
      el.toggleAttribute('data-on', Boolean(label))
      if (!label) return
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      if (el.firstChild.textContent !== label) el.firstChild.textContent = label
    }
    const hide = () => ref.current?.removeAttribute('data-on')
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', hide, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', hide)
      document.documentElement.removeEventListener('pointerleave', hide)
    }
  }, [])

  return (
    <div ref={ref} className="cursor-label" aria-hidden="true">
      <span />
    </div>
  )
}
