export default function PageHero({ eyebrow, title, copy, image }) {
  return <section className="page-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(30,21,17,.82),rgba(30,21,17,.38)),url(${image})`}}>
    <div className="container page-hero-content"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{copy && <p>{copy}</p>}</div>
  </section>
}
