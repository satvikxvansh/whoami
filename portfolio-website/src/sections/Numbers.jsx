import { PASSES } from '../data'
import PixelIcon from '../components/PixelIcon'
import SectionTitle from '../components/SectionTitle'

export default function Numbers() {
  return (
    <section id="numbers" className="section wrap">
      <SectionTitle icon="trophy">numbers</SectionTitle>
      <ul className="passes">
        {PASSES.map((p, i) => (
          <li key={p.title} data-reveal="pass" style={{ '--i': i, '--pass': p.colour, '--pass-ink': p.ink }}>
            <div className="pass px-hover">
              <span className="pass-strap" aria-hidden="true" />
              <div className="pass-card">
                <span className="pass-slot" aria-hidden="true" />
                <PixelIcon name={p.icon} size={60} />
                <b>{p.big}</b>
                <span className="pass-title">{p.title}</span>
                <span className="pass-detail">{p.detail}</span>
                <span className="pass-foot">{p.foot}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
