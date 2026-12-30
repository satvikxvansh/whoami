import { useState } from 'react'
import { BOOKS, PROFILE, SONG } from '../data'
import { useClock } from '../hooks/useClock'
import { say } from '../lib/say'
import Logo from '../components/Logo'
import PixelIcon from '../components/PixelIcon'
import Terminal from '../components/Terminal'

function Record() {
  const [playing, setPlaying] = useState(false)
  return (
    <button
      type="button"
      className="record"
      data-playing={playing || undefined}
      data-label={playing ? 'stop' : 'give it a spin'}
      aria-pressed={playing}
      aria-label="spin the record"
      onClick={() => {
        if (!playing) say('imagine this with sound.')
        setPlaying(!playing)
      }}
    >
      <span className="record-disc" />
      <span className="record-sleeve">
        <svg viewBox="0 0 300 300" aria-hidden="true">
          <rect width="300" height="300" fill="#f2e6cf" />
          <circle cx="196" cy="112" r="74" fill="#cf1030" />
          <g fill="none" stroke="#1b1916" strokeWidth="9">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <path key={i} d={`M-10 ${186 + i * 19}q52-${46 - i * 5} 104 0t104 0 104 0 104 0`} />
            ))}
          </g>
          <text x="22" y="50" fontSize="30" fontWeight="700" letterSpacing="-1.5" fill="#1b1916">side a</text>
        </svg>
      </span>
    </button>
  )
}

function Clock() {
  const { h, m, s, label } = useClock(PROFILE.timeZone)
  const hand = (deg) => ({ transform: `rotate(${deg}deg)` })
  return (
    <div className="clock" role="img" aria-label={`${label} in ${PROFILE.city}`} data-label={`${label} in ${PROFILE.city}`}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" className="clock-rim" />
        <circle cx="100" cy="100" r="80" className="clock-face" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M100 ${i % 3 ? 32 : 28}v${i % 3 ? 6 : 14}`} className="clock-tick" style={hand(i * 30)} />
        ))}
        <path d="M100 104V62" className="clock-hour" style={hand((h % 12) * 30 + m / 2)} />
        <path d="M100 108V42" className="clock-minute" style={hand(m * 6 + s / 10)} />
        <path d="M100 116V38" className="clock-second" style={hand(s * 6)} />
        <circle cx="100" cy="100" r="5.5" className="clock-pin" />
      </svg>
    </div>
  )
}

function Book({ book, i }) {
  const query = encodeURIComponent(`${book.title} ${book.author}`)
  return (
    <li style={{ '--w': book.w, '--h': book.h, '--cover': book.colour, '--ink': book.ink, '--i': i }}>
      <a className="book" href={`https://www.goodreads.com/search?q=${query}`} target="_blank" rel="noreferrer" aria-label={`${book.title}, ${book.author}`}>
        <span className="book-spine">
          <b>{book.title}</b>
        </span>
        <span className="book-front">
          <b>{book.title}</b>
          <i>{book.author}</i>
        </span>
      </a>
    </li>
  )
}

export default function Shelf() {
  return (
    <section id="shelf" className="shelf wrap" aria-label="shelf">
      <div className="shelf-top" data-reveal>
        <PixelIcon name="plant" size={112} className="shelf-plant" />
        <Terminal />
      </div>
      <div className="case" data-reveal>
        <div className="bay bay-song">
          <Record />
          <div className="song">
            <p className="song-line">{SONG.line}</p>
            <p className="song-title">
              on repeat:{' '}
              <a className="link" href={SONG.href} target="_blank" rel="noreferrer">
                {SONG.title}
              </a>
            </p>
            <p className="song-artist">{SONG.artist}</p>
          </div>
        </div>
        <div className="bay bay-books">
          <Clock />
          <ul className="books" data-reveal="books">
            {BOOKS.map((b, i) => (
              <Book key={b.title} book={b} i={i} />
            ))}
          </ul>
          <div className="frame">
            <Logo />
          </div>
        </div>
      </div>
    </section>
  )
}
