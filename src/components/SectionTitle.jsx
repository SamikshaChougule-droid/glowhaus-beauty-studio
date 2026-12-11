export default function SectionTitle({ eyebrow, title, copy, centered = false, light = false }) {
  return <div className={`section-title ${centered ? 'centered' : ''} ${light ? 'light' : ''}`}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{title}</h2>
    {copy && <p className="section-copy">{copy}</p>}
  </div>
}
