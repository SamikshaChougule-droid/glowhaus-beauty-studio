
import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const looks = [
  {
    id: 1,
    title: 'Butterfly Layers',
    category: 'Haircuts',
    description: 'Face-framing movement with long, airy layers.',
    image: '/images/look-01.webp',
  },
  {
    id: 2,
    title: 'Long Layered Cut',
    category: 'Haircuts',
    description: 'Length, softness and natural movement.',
    image: '/images/look-02.webp',
  },
  {
    id: 3,
    title: 'Shoulder-Length Layers',
    category: 'Haircuts',
    description: 'A versatile shape with a soft finish.',
    image: '/images/look-03.webp',
  },
  {
    id: 4,
    title: 'Sleek Modern Bob',
    category: 'Haircuts',
    description: 'A clean silhouette with polished edges.',
    image: '/images/look-04.webp',
  },
  {
    id: 5,
    title: 'Caramel Balayage',
    category: 'Colour',
    description: 'Warm ribbons blended through brunette hair.',
    image: '/images/look-05.webp',
  },
  {
    id: 6,
    title: 'Mocha Highlights',
    category: 'Colour',
    description: 'Subtle dimension with a rich brunette base.',
    image: '/images/look-06.webp',
  },
  {
    id: 7,
    title: 'Copper Brunette',
    category: 'Colour',
    description: 'A warm copper tone with glossy depth.',
    image: '/images/look-07.webp',
  },
  {
    id: 8,
    title: 'Bouncy Blowout',
    category: 'Styling',
    description: 'Soft volume, movement and a salon finish.',
    image: '/images/look-08.webp',
  },
  {
    id: 9,
    title: 'Soft Glam Waves',
    category: 'Styling',
    description: 'Beautiful flowing waves for every occasion.',
    image: '/images/look-09.webp',
  },
  {
    id: 10,
    title: 'Classic Indian Bridal',
    category: 'Bridal',
    description: 'Traditional bridal beauty with timeless elegance.',
    image: '/images/look-10.webp',
  },
  {
    id: 11,
    title: 'Floral Bridal Bun',
    category: 'Bridal',
    description: 'An elegant updo with beautiful floral details.',
    image: '/images/look-11.webp',
  },
  {
    id: 12,
    title: 'Reception Glam',
    category: 'Bridal',
    description: 'A radiant look for your special celebration.',
    image: '/images/look-12.webp',
  },
]

const categories = ['All', 'Haircuts', 'Colour', 'Styling', 'Bridal']

export default function LookGallery({ compact = false }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredLooks = useMemo(() => {
    const filtered =
      activeCategory === 'All'
        ? looks
        : looks.filter(
            (look) => look.category === activeCategory
          )

    return compact ? filtered.slice(0, 4) : filtered
  }, [activeCategory, compact])

  const getCount = (category) => {
    if (category === 'All') return looks.length

    return looks.filter(
      (look) => look.category === category
    ).length
  }

  return (
    <>
      <style>{`
        .glow-gallery {
          width: 100%;
          margin: 40px 0;
          color: #382820;
        }

        /* FILTERS */

        .glow-gallery-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
          margin-bottom: 32px;
        }

        .glow-gallery-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .glow-filter {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 12px 17px;
          background: transparent;
          border: 1px solid #ded2c3;
          color: #59483b;
          font-family: inherit;
          font-size: 10px;
          letter-spacing: .05em;
          cursor: pointer;
          transition: all .25s ease;
        }

        .glow-filter:hover {
          border-color: #a87935;
          color: #a87935;
        }

        .glow-filter.active {
          background: #422c20;
          color: #fff8ef;
          border-color: #422c20;
        }

        .glow-filter-count {
          font-size: 9px;
          opacity: .7;
        }

        .glow-gallery-result {
          color: #a18b76;
          font-size: 8px;
          letter-spacing: .16em;
          margin: 0;
        }

        /* GALLERY GRID */

        .glow-gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 42px 22px;
          align-items: start;
        }

        /* CARD */

        .glow-look-card {
          min-width: 0;
          animation: glowReveal .5s ease both;
          animation-delay: calc(var(--index) * 35ms);
        }

        @keyframes glowReveal {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* IMAGE */

        .glow-look-image-wrap {
          width: 100%;
          aspect-ratio: 4 / 5;
          position: relative;
          overflow: hidden;
          background: #e7d9cb;
        }

        .glow-look-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 35%;
          transition: transform .7s ease;
        }

        .glow-look-card:hover .glow-look-image {
          transform: scale(1.055);
        }

        /* NUMBER */

        .glow-look-number {
          position: absolute;
          top: 12px;
          left: 12px;
          width: 31px;
          height: 31px;
          display: grid;
          place-items: center;
          background: #faf5eb;
          color: #483326;
          font-family: 'Playfair Display', serif;
          font-size: 11px;
        }

        /* IMAGE OVERLAY */

        .glow-look-overlay {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 35px 13px 13px;
          color: white;
          font-size: 8px;
          letter-spacing: .2em;
          background: linear-gradient(
            transparent,
            rgba(35, 23, 17, .7)
          );
          opacity: 0;
          transition: opacity .3s ease;
        }

        .glow-look-card:hover .glow-look-overlay {
          opacity: 1;
        }

        /* TEXT */

        .glow-look-details {
          padding-top: 15px;
        }

        .glow-look-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
          color: #97703d;
        }

        .glow-look-meta span {
          font-size: 8px;
          font-weight: 600;
          letter-spacing: .18em;
          text-transform: uppercase;
        }

        .glow-look-meta svg {
          transition: transform .25s ease;
        }

        .glow-look-card:hover .glow-look-meta svg {
          transform: translate(3px, -3px);
        }

        .glow-look-details h3 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(16px, 1.35vw, 20px);
          font-weight: 500;
          line-height: 1.3;
          color: #3b2b22;
          margin: 0 0 7px;
        }

        .glow-look-details p {
          font-size: 10px;
          line-height: 1.7;
          color: #88796c;
          margin: 0;
        }

        /* FOOTER */

        .glow-gallery-bottom {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin-top: 48px;
          padding-top: 19px;
          border-top: 1px solid #e5d9ca;
          color: #a18b76;
          font-size: 8px;
          letter-spacing: .15em;
        }

        /* COMPACT HOME GALLERY */

        .glow-gallery.compact {
          margin-top: 25px;
        }

        .glow-gallery.compact .glow-gallery-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .glow-gallery.compact .glow-gallery-bottom {
          display: none;
        }

        /* TABLET */

        @media (max-width: 1024px) {
          .glow-gallery-grid,
          .glow-gallery.compact .glow-gallery-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 32px 18px;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .glow-gallery-grid,
          .glow-gallery.compact .glow-gallery-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 28px 13px;
          }

          .glow-gallery-top {
            flex-direction: column;
            align-items: flex-start;
          }

          .glow-gallery-filters {
            gap: 7px;
          }

          .glow-filter {
            padding: 10px 11px;
            gap: 8px;
            font-size: 9px;
          }

          .glow-look-details {
            padding-top: 11px;
          }

          .glow-look-details h3 {
            font-size: 15px;
          }

          .glow-look-details p {
            font-size: 9px;
          }

          .glow-gallery-bottom {
            flex-direction: column;
            line-height: 1.8;
            font-size: 7px;
          }

          .glow-look-overlay {
            display: none;
          }
        }

        @media (max-width: 380px) {
          .glow-gallery-grid,
          .glow-gallery.compact .glow-gallery-grid {
            gap: 23px 10px;
          }

          .glow-filter {
            padding: 9px 8px;
            gap: 6px;
            font-size: 8px;
          }

          .glow-look-details h3 {
            font-size: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .glow-look-card,
          .glow-look-image,
          .glow-look-overlay {
            animation: none;
            transition: none;
          }
        }
      `}</style>

      <div className={`glow-gallery ${compact ? 'compact' : ''}`}>

        {!compact && (
          <div className="glow-gallery-top">

            <div className="glow-gallery-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`glow-filter ${
                    activeCategory === category ? 'active' : ''
                  }`}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  <span>{category}</span>

                  <span className="glow-filter-count">
                    {getCount(category)}
                  </span>
                </button>
              ))}
            </div>

            <p className="glow-gallery-result">
              SHOWING {filteredLooks.length} LOOKS
            </p>

          </div>
        )}

        <div className="glow-gallery-grid">

          {filteredLooks.map((look, index) => (
            <article
              className="glow-look-card"
              key={look.id}
              style={{ '--index': index }}
            >

              <div className="glow-look-image-wrap">

                <img
                  className="glow-look-image"
                  src={look.image}
                  alt={`${look.title} - Indian ${look.category} inspiration`}
                  loading="lazy"
                  decoding="async"
                />

                <span className="glow-look-number">
                  {String(look.id).padStart(2, '0')}
                </span>

                <span className="glow-look-overlay">
                  GLOWHAUS LOOKBOOK
                </span>

              </div>

              <div className="glow-look-details">

                <div className="glow-look-meta">
                  <span>{look.category}</span>
                  <ArrowUpRight size={16} />
                </div>

                <h3>{look.title}</h3>

                <p>{look.description}</p>

              </div>

            </article>
          ))}

        </div>

        <div className="glow-gallery-bottom">
          <span>
            BEAUTY IS PERSONAL. YOUR LOOK SHOULD BE TOO.
          </span>

          <span>
            GLOWHAUS BEAUTY & HAIR STUDIO
          </span>
        </div>

      </div>
    </>
  )
}
