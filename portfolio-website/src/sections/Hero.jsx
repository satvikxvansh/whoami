import { BIO, HEADLINE, PROFILE, SOCIALS } from '../data'
import { useClock } from '../hooks/useClock'
import { say } from '../lib/say'
import PixelIcon from '../components/PixelIcon'

function Headline() {
  let n = 0
  return (
    <h1 className="display">
      {HEADLINE.map((line, i) => (
        <span className="display-line" key={i}>
          {line.map(({ text, icon }) => (
            <span key={text + n} className="focus-word" style={{ '--at': n++ }}>
              {icon ? (
                <span className={`act act-${icon} px-hover`}>
                  <PixelIcon name={icon} size="0.86em" />
                  {text}
                </span>
              ) : (
                text
              )}{' '}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

function Dial({ h, m }) {
  // One turn a day: the sun is at the top at noon, the moon at midnight.
  const turn = ((h + m / 60) / 24) * 360 + 180
  return (
    <span className="dial" data-night={h < 6 || h >= 18 || undefined} aria-hidden="true">
      <span style={{ rotate: `${turn}deg` }}>
        <i className="dial-sun" />
        <i className="dial-moon" />
      </span>
    </span>
  )
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(PROFILE.email)
    say('email copied. go on then.')
  } catch {
    window.location.href = `mailto:${PROFILE.email}`
  }
}

export function SocialIcons({ children }) {
  return (
    <ul className="socials">
      <li>
        <button type="button" onClick={copyEmail} aria-label={`copy my email, ${PROFILE.email}`} data-label="copy email" className="px-hover">
          <PixelIcon name="mail-small" size={26} />
        </button>
      </li>
      {SOCIALS.map((s) => (
        <li key={s.icon}>
          <a href={s.href} target="_blank" rel="noreferrer" aria-label={`${s.label}, ${s.handle}`} data-label={s.handle} className="px-hover">
            <PixelIcon name={`${s.icon}-small`} size={26} />
          </a>
        </li>
      ))}
      {children}
    </ul>
  )
}

export default function Hero() {
  const time = useClock(PROFILE.timeZone)
  return (
    <section id="home" className="hero wrap">
      <Headline />
      <div className="split hero-intro">
        <div className="hero-who rise" style={{ '--d': 1 }}>
          <span className="hero-face" data-label="that's satvik">
            {PROFILE.avatar.startsWith('/') ? (
              <img src={PROFILE.avatar} alt="" />
            ) : (
              <PixelIcon name={PROFILE.avatar} size={64} />
            )}
          </span>
          <div>
            <p className="hero-name">{PROFILE.name}</p>
            <p className="hero-place">
              {PROFILE.city}, {time.label} <Dial {...time} />
            </p>
          </div>
        </div>
        <div className="rise" style={{ '--d': 2 }}>
          <p className="lead">
            {BIO.before}
            {BIO.links.map((l) => (
              <span key={l.href}>
                <a className="link" href={l.href} target="_blank" rel="noreferrer">
                  {l.text}
                </a>
                {l.after}
              </span>
            ))}
          </p>
          <SocialIcons>
            <li>
              <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="resume px-hover">
                <PixelIcon name="doc-small" size={24} />
                <span className="link">resume</span>
              </a>
            </li>
          </SocialIcons>
        </div>
      </div>
    </section>
  )
}
