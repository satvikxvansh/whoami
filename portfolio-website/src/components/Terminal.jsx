import { useEffect, useRef, useState } from 'react'
import { TERMINAL } from '../data'
import { reducedMotion } from '../lib/say'

const TYPE_SPEED = 55
const LINE_DELAY = 120
const PAUSE_AFTER = 1800

function Prompt({ children }) {
  return (
    <p>
      <span className="crt-prompt">~ ❯ </span>
      {children}
    </p>
  )
}

const Lines = ({ lines }) => lines.map(([text, tone], i) => <p key={i} data-tone={tone}>{text}</p>)

// A small computer that types out TERMINAL from data.js on a loop while it is on screen.
export default function Terminal() {
  const root = useRef(null)
  const body = useRef(null)
  const [still] = useState(reducedMotion)
  const [visible, setVisible] = useState(false)
  // block = which command, typed = characters shown, lines = output rows shown
  const [{ block, typed, lines }, setStep] = useState({ block: 0, typed: 0, lines: 0 })
  const current = TERMINAL[block]

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (still || !visible) return
    const typing = typed < current.cmd.length
    const printing = !typing && lines < current.out.length
    const id = setTimeout(
      () =>
        setStep((s) => {
          if (typing) return { ...s, typed: s.typed + 1 }
          if (printing) return { ...s, lines: s.lines + 1 }
          return { block: (s.block + 1) % TERMINAL.length, typed: 0, lines: 0 }
        }),
      typing ? TYPE_SPEED : printing ? LINE_DELAY : PAUSE_AFTER,
    )
    return () => clearTimeout(id)
  }, [still, visible, typed, lines, current])

  useEffect(() => {
    body.current.scrollTop = body.current.scrollHeight
  }, [block, typed, lines])

  return (
    <div ref={root} className="crt" aria-hidden="true">
      <div className="crt-case">
        <div className="crt-screen" ref={body}>
          {still ? (
            <>
              <Prompt>{TERMINAL[0].cmd}</Prompt>
              <Lines lines={TERMINAL[0].out} />
            </>
          ) : (
            <>
              {TERMINAL.slice(0, block).map((b) => (
                <div key={b.cmd}>
                  <Prompt>{b.cmd}</Prompt>
                  <Lines lines={b.out} />
                </div>
              ))}
              <Prompt>
                {current.cmd.slice(0, typed)}
                <i className="crt-caret" />
              </Prompt>
              <Lines lines={current.out.slice(0, lines)} />
            </>
          )}
        </div>
        <div className="crt-trim">
          <span>sv-24</span>
          <i />
        </div>
      </div>
      <div className="crt-foot" />
    </div>
  )
}
