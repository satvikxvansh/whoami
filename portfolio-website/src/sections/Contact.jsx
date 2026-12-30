import { useMemo, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { CONTACT, PROFILE } from '../data'
import { buildGraph, hopsFrom } from '../lib/graph'
import { goTo, say } from '../lib/say'
import Mascot from '../components/Mascot'
import { SocialIcons } from './Hero'

const W = 1680
const H = 1000
const GRAPH = buildGraph({ cols: 17, rows: 11, step: 104, seed: 27 })
const POKES = ['ow.', 'that was a breadth-first search.', 'visited. please stop.', 'o(v + e), every time.', 'fill in the form instead?']

// Poking the mascot runs a breadth-first search across the floor, one ring of nodes at a time.
function Floor({ wave }) {
  const hops = useMemo(() => wave && hopsFrom(GRAPH.nodes, wave.start), [wave])
  return (
    <svg className="floor-graph" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <g key={wave?.id ?? 0} data-wave={wave ? '' : undefined}>
        {GRAPH.edges.map(([a, b]) => {
          const [p, q] = [GRAPH.nodes[a], GRAPH.nodes[b]]
          return <path key={`${a}-${b}`} d={`M${p.x} ${p.y} ${q.x} ${q.y}`} style={hops && { '--hop': Math.min(hops[a], hops[b]) + 0.5 }} data-lost={hops?.[a] === -1 || undefined} />
        })}
        {GRAPH.nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.size} style={hops && { '--hop': hops[i] }} data-lost={hops?.[i] === -1 || undefined} />
        ))}
      </g>
    </svg>
  )
}

function Form() {
  const form = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const [sender, setSender] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    const { service, template, publicKey } = CONTACT.emailjs
    try {
      await emailjs.sendForm(service, template, form.current, { publicKey })
      setSender(new FormData(form.current).get('name').trim().split(/\s+/)[0])
      setStatus('sent')
      say('delivered. i carried it myself.')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form form-sent" role="status">
        <p className="form-thanks">got it. thanks{sender && `, ${sender}`}.</p>
        <p>i'll get back to you shortly.</p>
      </div>
    )
  }

  return (
    <form ref={form} className="form" onSubmit={submit}>
      <label>
        name
        <input name="name" type="text" required autoComplete="name" placeholder="your name" />
      </label>
      <label>
        email
        <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
      </label>
      <label>
        message
        <textarea name="message" required rows={4} placeholder="tell me about it" />
      </label>
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'sending' : 'send message'}
      </button>
      <p className="form-error" role="alert">
        {status === 'failed' && (
          <>
            that didn't send. try again, or email <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
          </>
        )}
      </p>
    </form>
  )
}

export default function Contact() {
  const floor = useRef(null)
  const poked = useRef(0)
  const [wave, setWave] = useState(null)

  const poke = (e) => {
    // Start the search at the node nearest to the mascot, in the drawing's own coordinates.
    const svg = floor.current.querySelector('.floor-graph')
    const box = e.currentTarget.getBoundingClientRect()
    const at = new DOMPoint(box.left + box.width / 2, box.top + box.height / 2).matrixTransform(svg.getScreenCTM().inverse())
    let start = 0
    GRAPH.nodes.forEach((n, i) => {
      const best = GRAPH.nodes[start]
      if (Math.hypot(n.x - at.x, n.y - at.y) < Math.hypot(best.x - at.x, best.y - at.y)) start = i
    })
    say(POKES[poked.current++ % POKES.length])
    setWave({ start, id: poked.current })
  }

  return (
    <footer id="contact" ref={floor} className="floor">
      <svg className="floor-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H1440V120Q720-108 0 120Z" />
      </svg>
      <Floor wave={wave} />
      <div className="wrap floor-in">
        <div className="floor-main">
          <button type="button" className="floor-mascot" onClick={poke} aria-label="poke node, the mascot" data-label="poke">
            <Mascot size={132} />
          </button>
          <h2 className="floor-title">{CONTACT.title}</h2>
          <p className="floor-lead">{CONTACT.lead}</p>
        </div>
        <Form />
        <div className="floor-end">
          <div>
            <p className="signature" data-reveal="write">
              {PROFILE.firstName}
            </p>
            <a className="link" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
          </div>
          <SocialIcons />
          <button type="button" className="to-top" onClick={() => goTo('home')} aria-label="back to top">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
