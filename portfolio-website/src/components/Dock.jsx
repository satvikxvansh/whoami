import { useCallback, useEffect, useRef, useState } from 'react'
import { NAV } from '../data'
import { goTo } from '../lib/say'
import { useTheme } from '../hooks/useTheme'
import Mascot from './Mascot'

const HALF = 4

// Which section is on screen: the last one whose top has passed the upper third.
function useSection() {
  const [id, setId] = useState('home')
  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const line = window.innerHeight * 0.38
      let current = 'home'
      for (const { id } of NAV) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      const page = document.documentElement
      if (window.scrollY + window.innerHeight >= page.scrollHeight - 4) current = NAV.at(-1).id
      setId(current)
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return id
}

function Bubble({ text, hidden }) {
  return (
    <p className="bubble" data-hidden={hidden || !text || undefined} role="status">
      {text && <span key={text}>{text}</span>}
      <i aria-hidden="true" />
    </p>
  )
}

export default function Dock() {
  const section = useSection()
  const [open, setOpen] = useState(false)
  const [remark, setRemark] = useState('')
  const [dark, toggleTheme] = useTheme()
  const timer = useRef(0)
  const dock = useRef(null)

  const speak = useCallback((text) => {
    clearTimeout(timer.current)
    setRemark(text)
    timer.current = setTimeout(() => setRemark(''), 4200)
  }, [])

  // Wait a beat on each section so scrolling straight past stays quiet.
  useEffect(() => {
    const id = setTimeout(() => speak(NAV.find((n) => n.id === section).says), section === 'home' ? 900 : 500)
    return () => clearTimeout(id)
  }, [section, speak])

  useEffect(() => {
    const onSay = (e) => speak(e.detail)
    window.addEventListener('node:say', onSay)
    return () => {
      window.removeEventListener('node:say', onSay)
      clearTimeout(timer.current)
    }
  }, [speak])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      dock.current?.querySelector('.dock-face').focus()
    }
    const onDown = (e) => {
      if (!dock.current?.contains(e.target)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    goTo(id)
  }

  const hover = (value) => (e) => {
    if (e.pointerType === 'mouse') setOpen(value)
  }

  const word = (item, i) => (
    <button
      key={item.id}
      type="button"
      style={{ '--i': i }}
      aria-current={section === item.id ? 'true' : undefined}
      onClick={() => go(item.id)}
    >
      {item.label}
    </button>
  )

  return (
    <header ref={dock} className="dock" data-open={open} data-section={section} onPointerLeave={hover(false)}>
      <div className="dock-fog" aria-hidden="true" />
      <button
        type="button"
        className="dock-face"
        aria-label={open ? 'close menu' : 'open menu'}
        aria-expanded={open}
        aria-controls="dock-words"
        onPointerEnter={hover(true)}
        onClick={(e) => {
          // A mouse has already opened it by hovering; only taps and keys need to toggle.
          if (e.nativeEvent.pointerType !== 'mouse') setOpen((v) => !v)
        }}
      >
        <Mascot size={42} />
      </button>
      <nav id="dock-words" className="dock-words" aria-label="sections" inert={!open}>
        <div>{NAV.slice(0, HALF).map((item, i) => word(item, HALF - 1 - i))}</div>
        <div>
          {NAV.slice(HALF).map(word)}
          <button type="button" className="dock-theme" style={{ '--i': HALF }} onClick={toggleTheme}>
            {dark ? 'light' : 'dark'}
          </button>
        </div>
      </nav>
      <Bubble text={remark} hidden={open} />
    </header>
  )
}
