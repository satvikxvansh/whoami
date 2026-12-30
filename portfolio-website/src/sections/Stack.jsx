import { FUNDAMENTALS, TOOLS } from '../data'
import PixelIcon from '../components/PixelIcon'
import SectionTitle from '../components/SectionTitle'

export default function Stack() {
  return (
    <section id="stack" className="section wrap split">
      <SectionTitle icon="blocks">what i build with</SectionTitle>
      <div>
        <ul className="tools">
          {TOOLS.map((t, i) => (
            <li key={t.name} data-reveal style={{ '--d': `${(i % 4) * 0.05}s` }}>
              <a className="tool px-hover" href={t.href} target="_blank" rel="noreferrer">
                <PixelIcon name={t.name} size={40} />
                {t.label ?? t.name}
              </a>
            </li>
          ))}
        </ul>
        <p className="lead fundamentals" data-reveal>
          {FUNDAMENTALS}
        </p>
      </div>
    </section>
  )
}
