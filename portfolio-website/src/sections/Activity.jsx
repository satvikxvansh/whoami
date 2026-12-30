import { useState } from 'react'
import { GITHUB, LEETCODE, PROJECTS } from '../data'
import ContributionGrid from '../components/ContributionGrid'
import PixelIcon from '../components/PixelIcon'
import SectionTitle from '../components/SectionTitle'

const BLOCKS = 24

function Handle({ id, icon, handle, view, setView }) {
  return (
    <button type="button" className="handle px-hover" aria-pressed={view === id} onClick={() => setView(id)}>
      <PixelIcon name={icon} size="0.8em" />@{handle}
    </button>
  )
}

export default function Activity() {
  const [view, setView] = useState('leetcode')
  const picks = { view, setView }
  return (
    <section id="activity" className="section wrap">
      <SectionTitle icon="flame">activity</SectionTitle>
      <div data-reveal>
        <p className="big-line">
          i ship code as <Handle id="github" icon="github" handle={GITHUB.handle} {...picks} /> and have solved{' '}
          {LEETCODE.solved} leetcode problems as <Handle id="leetcode" icon="sword" handle={LEETCODE.handle} {...picks} />.{' '}
          {LEETCODE.streak}-day streak, still going.
        </p>
        <ul className="activity-rows" key={view}>
          {view === 'leetcode'
            ? LEETCODE.breakdown.map((b, i) => (
                <li key={b.label} style={{ '--i': i }}>
                  <a href={`https://leetcode.com/u/${LEETCODE.handle}`} target="_blank" rel="noreferrer">
                    <span className="row-name">{b.label}</span>
                    <span className="blocks" aria-hidden="true" style={{ '--c': b.colour }}>
                      {Array.from({ length: BLOCKS }, (_, n) => (
                        <i key={n} data-on={n < Math.round((b.value / b.total) * BLOCKS) || undefined} style={{ '--n': n }} />
                      ))}
                    </span>
                    <span className="row-count">
                      <b style={{ color: `color-mix(in oklab, ${b.colour} 82%, var(--foreground))` }}>{b.value}</b> of {b.total}
                    </span>
                  </a>
                </li>
              ))
            : PROJECTS.map((p, i) => (
                <li key={p.id} style={{ '--i': i }}>
                  <a href={p.code} target="_blank" rel="noreferrer">
                    <span className="row-name">{p.name}</span>
                    <span className="row-count">{p.tags.slice(0, 3).join(', ')}</span>
                  </a>
                </li>
              ))}
        </ul>
      </div>
      <div data-reveal>
        <ContributionGrid handle={GITHUB.handle} />
      </div>
    </section>
  )
}
