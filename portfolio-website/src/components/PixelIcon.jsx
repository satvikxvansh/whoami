import { memo } from 'react'
import { PIXEL_ICONS } from '../lib/pixel-icons'

// Turns one row of characters into a single path per colour, merging runs of equal pixels.
function rowPaths(row, y, palette) {
  const paths = {}
  for (let x = 0; x < row.length; ) {
    const ch = row[x]
    let end = x + 1
    while (row[end] === ch) end++
    if (ch !== '.') paths[ch] = `${paths[ch] ?? ''}M${x} ${y}h${end - x}v1H${x}z`
    x = end
  }
  return Object.entries(paths).map(([ch, d]) => (
    <path key={ch} d={d} fill={palette[ch] === 'ink' ? 'var(--foreground)' : palette[ch]} />
  ))
}

function PixelIcon({ name, size = 40, className = '' }) {
  const { p, r } = PIXEL_ICONS[name]
  const w = r[0].length
  // Centre the art in a square box so icons of different shapes line up.
  const box = Math.max(w, r.length)
  return (
    <svg
      viewBox={`${(w - box) / 2} ${(r.length - box) / 2} ${box} ${box}`}
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`px ${className}`}
    >
      {r.map((row, y) => (
        <g key={y} style={{ '--r': y }}>
          {rowPaths(row, y, p)}
        </g>
      ))}
    </svg>
  )
}

export default memo(PixelIcon)
