import { JOURNEY } from '../data'
import Mascot from '../components/Mascot'
import PixelIcon from '../components/PixelIcon'
import SectionTitle from '../components/SectionTitle'

export default function Journey() {
  return (
    <section id="journey" className="section wrap">
      <SectionTitle icon="cap">journey</SectionTitle>
      <div className="sheets">
        {JOURNEY.map((j, i) => (
          <article key={j.title} className="sheet px-hover" data-reveal style={{ '--sheet': j.colour, '--sheet-ink': j.ink, '--d': `${i * 0.09}s` }}>
            <div className="sheet-top">
              <span className="sheet-cover">
                <PixelIcon name={j.icon} size={60} />
              </span>
              <span>{j.period}</span>
            </div>
            <h3 className="sheet-title">{j.title}</h3>
            <p className="sheet-place">{j.place}</p>
            <ul className="sheet-points">
              {j.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="sheet-take">
              <Mascot size={44} />
              <span>{j.says}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
