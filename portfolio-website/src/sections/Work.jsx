import { useEffect, useRef, useState } from 'react'
import { PROJECTS } from '../data'
import { reducedMotion } from '../lib/say'

const ART = {
  // Lines of code, with the cited ones bracketed.
  cite: (
    <g fill="currentColor">
      {[[610, 34, 330], [680, 96, 200], [680, 158, 270], [60, 270, 250], [130, 332, 210], [130, 394, 270], [60, 456, 180]].map(([x, y, w]) => (
        <rect key={y} x={x} y={y} width={w} height="30" rx="15" />
      ))}
      <path d="M84 318H24v120h60" fill="none" stroke="currentColor" strokeWidth="16" strokeLinejoin="round" strokeLinecap="round" />
    </g>
  ),
  // Four racers at different points in their lanes.
  lanes: (
    <g fill="currentColor">
      {[[610, 890], [450, 690], [0, 390], [0, 250]].map(([from, x], i) => (
        <g key={x}>
          <rect x={from} y={i * 140 + 62} width={x - from} height="18" />
          <rect x={x - 32} y={i * 140 + 39} width="64" height="64" rx="8" transform={`rotate(45 ${x} ${i * 140 + 71})`} />
        </g>
      ))}
    </g>
  ),
  bars: (
    <g fill="currentColor">
      {[90, 150, 120, 210, 180, 290, 250, 380, 340, 460].map((h, i) => (
        <rect key={i} x={i * 96 + 24} y={560 - h} width="64" height={h} rx="10" />
      ))}
    </g>
  ),
  plates: (
    <g fill="none" stroke="currentColor" strokeWidth="26">
      {[[180, 470, 150], [560, 250, 220], [900, 480, 170]].map(([x, y, r]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r} />
          <circle cx={x} cy={y} r={r * 0.55} strokeWidth="12" />
        </g>
      ))}
    </g>
  ),
  graph: (
    <g stroke="currentColor" strokeWidth="8" fill="currentColor">
      <path d="M90 470 300 330 210 540M300 330 520 480 720 300 940 420M520 480 640 560M720 300 600 90 860 70 940 420M300 330 600 90" fill="none" />
      {[[90, 470, 26], [300, 330, 40], [210, 540, 20], [520, 480, 32], [720, 300, 48], [940, 420, 28], [600, 90, 30], [860, 70, 22], [640, 560, 16]].map(([x, y, r]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={r} />
      ))}
    </g>
  ),
  keys: (
    <g fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round">
      {[130, 330, 530, 730, 930].map((x) => (
        <path key={x} d={`M${x} 400v130M${x - 56} 432l112 66M${x + 56} 432l-112 66`} />
      ))}
    </g>
  ),
}

function Poster({ project, index, active, onPick }) {
  const inner = (
    <>
      <svg className="poster-art" viewBox="0 0 1000 562" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {ART[project.art]}
      </svg>
      <span className="poster-title">{project.title}</span>
      <span className="poster-tagline">{project.tagline}</span>
      <span className="poster-window">
        <span className="poster-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <img src={project.image} alt={`screenshot of ${project.name}`} draggable="false" />
      </span>
    </>
  )
  const href = project.live || project.code
  return (
    <a
      className="poster"
      href={href}
      target="_blank"
      rel="noreferrer"
      draggable="false"
      tabIndex={active ? 0 : -1}
      aria-hidden={!active}
      data-label={active ? (project.live ? 'open it' : 'see the code') : 'bring it here'}
      style={{ '--poster': project.colour, '--poster-ink': project.ink }}
      onClick={(e) => {
        if (active) return
        e.preventDefault()
        onPick(index)
      }}
    >
      {inner}
    </a>
  )
}

export default function Work() {
  const track = useRef(null)
  const dragged = useRef(false)
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const project = PROJECTS[active]

  const scrollTo = (i) => {
    const el = track.current
    const slide = el.children[Math.max(0, Math.min(PROJECTS.length - 1, i))]
    el.scrollTo({
      left: slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2,
      behavior: reducedMotion() ? 'auto' : 'smooth',
    })
  }

  // --off is how far each poster sits from the centre, in poster widths. CSS turns it into blur.
  useEffect(() => {
    const el = track.current
    let frame = 0
    const measure = () => {
      frame = 0
      const centre = el.scrollLeft + el.clientWidth / 2
      let best = 0
      let bestOff = Infinity
      ;[...el.children].forEach((slide, i) => {
        const off = Math.abs(slide.offsetLeft + slide.clientWidth / 2 - centre) / slide.clientWidth
        slide.style.setProperty('--off', off.toFixed(3))
        if (off < bestOff) [best, bestOff] = [i, off]
      })
      setActive(best)
    }
    const queue = () => {
      frame ||= requestAnimationFrame(measure)
    }
    measure()
    el.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])

  // Mouse dragging. Touch and trackpads already scroll natively.
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = track.current
    const startX = e.clientX
    const startLeft = el.scrollLeft
    let last = { x: startX, t: performance.now(), v: 0 }
    dragged.current = false
    const move = (ev) => {
      const dx = ev.clientX - startX
      if (!dragged.current && Math.abs(dx) < 6) return
      dragged.current = true
      el.dataset.dragging = ''
      el.scrollLeft = startLeft - dx
      const now = performance.now()
      last = { x: ev.clientX, t: now, v: (ev.clientX - last.x) / Math.max(1, now - last.t) }
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      if (!dragged.current) return
      // Land on the poster the flick was heading for. Any deliberate drag moves at least one along.
      const step = el.children[1].offsetLeft - el.children[0].offsetLeft
      const from = Math.round(startLeft / step)
      const moved = (el.scrollLeft - startLeft) / step
      const target = Math.round((el.scrollLeft - last.v * 260) / step)
      scrollTo(target === from && Math.abs(moved) > 0.12 ? from + Math.sign(moved) : target)
      setTimeout(() => delete el.dataset.dragging, 420)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    scrollTo(active + step)
  }

  return (
    <section id="work" className="work" aria-label="work" onKeyDown={onKeyDown}>
      <div
        ref={track}
        className="reel"
        onPointerDown={onPointerDown}
        onClickCapture={(e) => {
          if (!dragged.current) return
          dragged.current = false
          e.preventDefault()
          e.stopPropagation()
        }}
      >
        {PROJECTS.map((p, i) => (
          <Poster key={p.id} project={p} index={i} active={i === active} onPick={scrollTo} />
        ))}
      </div>

      <div className="wrap split work-caption" data-reveal>
        <div>
          <h2 className="work-name" key={project.id}>
            {project.name}
          </h2>
          <div className="chips" role="group" aria-label="choose a project">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                style={{ '--chip': p.colour }}
                aria-label={p.name}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => scrollTo(i)}
              />
            ))}
          </div>
        </div>
        <div>
          <div className="work-text" key={project.id} aria-live="polite">
            <p className="lead">{project.line}</p>
          </div>
          <p className="work-links">
            {project.live && (
              <a className="link" href={project.live} target="_blank" rel="noreferrer">
                open {project.name}
              </a>
            )}
            <a className={`link ${project.live ? 'link-quiet' : ''}`} href={project.code} target="_blank" rel="noreferrer">
              source code
            </a>
            <button type="button" className="link link-quiet" aria-expanded={open} aria-controls="work-details" onClick={() => setOpen((v) => !v)}>
              {open ? 'show less' : 'how it works'}
            </button>
          </p>
          <div id="work-details" className="work-details" data-open={open} inert={!open}>
            <div>
              <ul className="work-points">
                {project.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="work-tags">built with {project.tags.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
