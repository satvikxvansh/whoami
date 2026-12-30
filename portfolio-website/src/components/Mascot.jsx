import { useEffect, useRef } from 'react'

// "node": a graph node with one edge. The eyes follow the pointer.
export default function Mascot({ size = 46, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let frame = 0
    const look = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const box = el.getBoundingClientRect()
        const dx = e.clientX - (box.left + box.width / 2)
        const dy = e.clientY - (box.top + box.height * 0.6)
        const reach = Math.min(1, Math.hypot(dx, dy) / 160)
        const angle = Math.atan2(dy, dx)
        el.style.setProperty('--gx', (Math.cos(angle) * reach).toFixed(3))
        el.style.setProperty('--gy', (Math.sin(angle) * reach).toFixed(3))
      })
    }
    window.addEventListener('pointermove', look, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', look)
    }
  }, [])

  return (
    <svg ref={ref} viewBox="0 0 100 116" width={size} height={size * 1.16} className={`mascot ${className}`} aria-hidden="true">
      <g className="mascot-edge">
        <path d="M54 30 62 10" />
        <circle cx="63" cy="9" r="7.5" />
      </g>
      <circle cx="50" cy="66" r="48" className="mascot-body" />
      <path className="mascot-shade" d="M8 90a48 48 0 0 0 84 0 60 60 0 0 1-84 0Z" />
      <g className="mascot-eyes">
        <g className="mascot-lids">
          <ellipse cx="33" cy="60" rx="13" ry="15" />
          <ellipse cx="67" cy="60" rx="13" ry="15" />
          <g className="mascot-pupils">
            <circle cx="33" cy="60" r="6.6" />
            <circle cx="67" cy="60" r="6.6" />
          </g>
        </g>
      </g>
      <path className="mascot-mouth" d="M42 84q8 7 16 0" />
    </svg>
  )
}
