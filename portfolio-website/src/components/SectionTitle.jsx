import PixelIcon from './PixelIcon'

export default function SectionTitle({ icon, children }) {
  return (
    <h2 className="section-title px-hover" data-reveal>
      <PixelIcon name={icon} size={40} />
      {children}
    </h2>
  )
}
