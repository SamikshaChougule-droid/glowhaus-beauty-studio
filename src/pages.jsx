import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Heart,
  Leaf,
  MapPin,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  WandSparkles
} from 'lucide-react'
import { motion } from 'framer-motion'
import SectionTitle from './components/SectionTitle'
import PageHero from './components/PageHero'
import LookGallery from './components/LookGallery'
import WhatsApp, { whatsappUrl } from './components/WhatsApp'
import { services } from './data'
import {
  SALON_ADDRESS,
  SALON_HOURS,
  SALON_PHONE_DISPLAY,
  EMAIL_ADDRESS,
  WHATSAPP_NUMBER
} from './config'

const heroImage = '/images/look-01.webp'
const salonImage = '/images/salon-interior.webp'

// SERVICE CARDS

function ServiceCards({ limit }) {
  return (
    <div className="service-grid">
      {services.slice(0, limit || services.length).map((s) => (
        <Link
          className="service-card"
          to={s.id === 'bridal' ? '/bridal' : '/services'}
          key={s.id}
        >
          <div className="service-image">
            <img src={s.image} alt={s.title} />
            <span>{s.number}</span>
          </div>

          <div className="service-card-content">
            <p className="service-kicker">GLOWHAUS SERVICE</p>
            <h3>{s.title}</h3>
            <p>{s.text}</p>

            <span className="service-link">
              EXPLORE SERVICE <ArrowUpRight size={14} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}

// BRAND VALUES

function Values() {
  const values = [
    {
      icon: <Heart />,
      title: 'Listen first',
      copy: 'Your preferences, routine and comfort come before every recommendation.'
    },
    {
      icon: <Sparkles />,
      title: 'Care in the details',
      copy: 'Thoughtful consultations and considered finishing touches shape every visit.'
    },
    {
      icon: <Leaf />,
      title: 'Feel like yourself',
      copy: 'Beauty should feel personal, wearable and true to your own style.'
    }
  ]

  return (
    <div className="value-grid">
      {values.map((v, i) => (
        <article key={v.title}>
          <span>0{i + 1}</span>
          {v.icon}
          <h3>{v.title}</h3>
          <p>{v.copy}</p>
        </article>
      ))}
    </div>
  )
}

// HOME PAGE

export function Home() {
  return (
    <>
      <section className="home-hero">
        <div
          className="hero-image"
          style={{
            backgroundImage: `linear-gradient(
              90deg,
              rgba(26,18,15,.88) 0%,
              rgba(26,18,15,.58) 47%,
              rgba(26,18,15,.08) 100%
            ), url(${heroImage})`
          }}
        />

        <div className="container hero-content">
          <p className="eyebrow">
            GLOWHAUS BEAUTY & HAIR STUDIO
          </p>

          <h1>
            Indian beauty.
            <br />
            <em>Endless possibilities.</em>
          </h1>

          <p className="hero-lede">
            Expert hair care, advanced styling, radiant beauty
            and bridal artistry — thoughtfully brought together
            under one roof.
          </p>

          <div className="hero-actions">
            <WhatsApp>Book Appointment</WhatsApp>

            <Link to="/services" className="button button-outline">
              Explore Services <ArrowRight size={15} />
            </Link>
          </div>

          <div className="hero-proof">
            <span className="proof-stars">★★★★★</span>
            <span>
              PERSONALISED CONSULTATIONS · BEAUTY THAT FEELS LIKE YOU
            </span>
          </div>
        </div>

        <div className="hero-vertical">
          HAIR · COLOUR · STYLING · BRIDAL
        </div>
      </section>

      <div className="trust-strip">
        <div><Scissors /><span>PERSONALISED HAIR SERVICES</span></div>
        <div><ShieldCheck /><span>CARE-LED APPROACH</span></div>
        <div><WandSparkles /><span>BEAUTY & BRIDAL LOOKS</span></div>
        <div><Heart /><span>MADE AROUND YOU</span></div>
      </div>

      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="intro-photo">
            <img src={salonImage} alt="Modern GlowHaus salon interior" />
            <span className="photo-tag">THE GLOWHAUS EXPERIENCE</span>
          </div>

          <div className="intro-copy">
            <p className="eyebrow">A PLACE TO FEEL YOUR BEST</p>

            <h2>
              A beauty space
              <br />
              designed for <em>you.</em>
            </h2>

            <p>
              At GlowHaus, beauty is personal. From modern haircuts
              to luminous colour and bridal looks, we bring expert
              care, creativity and a welcoming atmosphere to every
              appointment.
            </p>

            <p>
              Come in with an idea, a reference or simply a wish
              for a refresh. We'll help you find a look that feels
              naturally yours.
            </p>

            <Link to="/about" className="text-arrow">
              DISCOVER OUR STORY <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section services-preview">
        <div className="container">
          <div className="section-heading-row">
            <SectionTitle
              eyebrow="THE GLOWHAUS EDIT"
              title={
                <>
                  Signature services.
                  <br />
                  <em>Beautifully considered.</em>
                </>
              }
              copy="From a fresh cut to your wedding-day look, discover thoughtful services for every version of you."
            />

            <Link to="/services" className="text-arrow desktop-link">
              VIEW ALL SERVICES <ArrowRight size={15} />
            </Link>
          </div>

          <ServiceCards limit={4} />

          <Link to="/services" className="text-arrow mobile-link">
            VIEW ALL SERVICES <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="section look-preview">
        <div className="container">
          <div className="section-heading-row">
            <SectionTitle
              eyebrow="THE LOOKBOOK"
              title={
                <>
                  Find a look
                  <br />
                  <em>that feels like you.</em>
                </>
              }
              copy="Explore a selection of haircut, colour, styling and bridal inspiration."
            />

            <Link to="/gallery" className="text-arrow desktop-link">
              EXPLORE THE LOOKBOOK <ArrowRight size={15} />
            </Link>
          </div>

          <LookGallery compact />

          <Link to="/gallery" className="text-arrow mobile-link">
            EXPLORE THE LOOKBOOK <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-grid">
          <div><span>01</span><strong>Personal</strong><small>CONSULTATIONS</small></div>
          <div><span>02</span><strong>Complete</strong><small>HAIR & BEAUTY CARE</small></div>
          <div><span>03</span><strong>Signature</strong><small>BRIDAL EXPERIENCES</small></div>
          <div><span>04</span><strong>Thoughtful</strong><small>DETAILS, ALWAYS</small></div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <SectionTitle
            eyebrow="THE GLOWHAUS PROMISE"
            title={
              <>
                The little things
                <br />
                <em>make the difference.</em>
              </>
            }
            copy="The best beauty experience is thoughtful, comfortable, considered and personal."
          />

          <Values />
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">YOUR NEXT LOOK STARTS HERE</p>
            <h2>
              Shall we make
              <br />
              <em>you feel lovely?</em>
            </h2>
          </div>

          <p>
            Tell us what you're thinking. We'll help you choose
            the right service and plan your visit.
          </p>

          <WhatsApp>Let's talk on WhatsApp</WhatsApp>
        </div>
      </section>
    </>
  )
}

// ABOUT PAGE

export function About() {
  return (
    <>
      <PageHero
        eyebrow="THE STORY BEHIND THE STUDIO"
        title={<>About <em>GlowHaus.</em></>}
        copy="A modern beauty and hair studio with a personal approach to every detail."
        image={salonImage}
      />

      <section className="section">
        <div className="container about-intro">
          <div>
            <p className="eyebrow">A BEAUTY SPACE TO CALL YOURS</p>
            <h2>
              Beauty is better
              <br />
              when it feels <em>like you.</em>
            </h2>
          </div>

          <div className="about-prose">
            <p>
              GlowHaus is imagined as a welcoming destination for
              hair, beauty and bridal experiences. We believe great
              results begin with listening: understanding your
              style, your routine and the look you want to feel
              confident wearing.
            </p>

            <p>
              Whether you're visiting for a fresh haircut, a colour
              refresh, a little self-care or a special occasion,
              our approach is simple: thoughtful service, considered
              details and beauty that feels true to you.
            </p>

            <WhatsApp>Start a conversation</WhatsApp>
          </div>
        </div>

        <div className="container about-wide">
          <img
            src="/images/salon-reception.webp"
            alt="Elegant beauty studio reception"
          />
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <SectionTitle
            eyebrow="WHAT MATTERS TO US"
            title={
              <>
                The GlowHaus
                <br />
                <em>little things.</em>
              </>
            }
            copy="The details behind a beauty experience that feels comfortable, considered and personal."
          />

          <Values />
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">COME AS YOU ARE</p>
            <h2>
              We'd love to
              <br />
              <em>meet you.</em>
            </h2>
          </div>

          <p>
            Have a question or want to talk through a look?
            Send us a message and let's plan your visit.
          </p>

          <WhatsApp>Contact GlowHaus</WhatsApp>
        </div>
      </section>
    </>
  )
}

// SERVICES PAGE

export function Services() {
  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title={
          <>
            Services made
            <br />
            <em>for your moment.</em>
          </>
        }
        copy="From everyday hair care to bridal transformations, explore a complete range of beauty and hair services."
        image="/images/look-08.webp"
      />

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="THE SERVICE MENU"
            title={
              <>
                Find your kind
                <br />
                <em>of glow.</em>
              </>
            }
            copy="Every visit begins with a conversation. Choose a service to explore, or message us for a personalised recommendation."
          />

          <div className="service-detail-grid">
            {services.map((s) => (
              <article key={s.id} className="service-detail">
                <div className="detail-image">
                  <img src={s.image} alt={s.title} />
                  <span>{s.number}</span>
                </div>

                <div className="detail-copy">
                  <p className="eyebrow">{s.subtitle}</p>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>

                  <ul>
                    {s.items.map((x) => (
                      <li key={x}>
                        <Check size={13} /> {x}
                      </li>
                    ))}
                  </ul>

                  <a
                    className="text-arrow"
                    href={whatsappUrl(
                      `Hello GlowHaus! I would like to enquire about ${s.title}. Please share details and availability.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    ENQUIRE ABOUT THIS SERVICE <ArrowRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">NOT SURE WHAT TO CHOOSE?</p>
            <h2>
              Let's find the right
              <br />
              <em>service for you.</em>
            </h2>
          </div>

          <p>
            Share your idea or inspiration with us.
            We'll help you work out the next step.
          </p>

          <WhatsApp>Ask us on WhatsApp</WhatsApp>
        </div>
      </section>
    </>
  )
}

// GALLERY PAGE

export function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="THE GLOWHAUS LOOKBOOK"
        title={
          <>
            Indian beauty.
            <br />
            <em>Endless possibilities.</em>
          </>
        }
        copy="Explore haircuts, colour, styling and bridal inspiration. Find a look that feels like you."
        image="/images/look-06.webp"
      />

      <section className="section gallery-page">
        <div className="container">
          <SectionTitle
            eyebrow="FIND YOUR LOOK"
            title={
              <>
                Find a look
                <br />
                <em>that feels like you.</em>
              </>
            }
            copy="Choose a category to explore different hair and beauty styles. Save a favourite and ask us about a consultation."
          />

          <LookGallery />
        </div>
      </section>
    </>
  )
}

// BRIDAL PAGE

export function Bridal() {
  return (
    <>
      <PageHero
        eyebrow="THE BRIDAL STUDIO"
        title={
          <>
            Bridal beauty
            <br />
            <em>that feels like you.</em>
          </>
        }
        copy="Timeless hair, considered makeup and thoughtful finishing touches for your most special days."
        image="/images/look-10.webp"
      />

      <section className="section">
        <div className="container bridal-intro">
          <div>
            <p className="eyebrow">YOUR DAY, YOUR SIGNATURE LOOK</p>
            <h2>
              Every detail,
              <br />
              <em>beautifully you.</em>
            </h2>
          </div>

          <div>
            <p>
              From the first consultation to the final finishing
              touch, your bridal look should feel personal,
              comfortable and true to your style. Explore traditional,
              soft-glam and contemporary inspiration.
            </p>

            <WhatsApp>Enquire about bridal bookings</WhatsApp>
          </div>
        </div>

        <div className="container bridal-grid">
          {[
            '/images/look-10.webp',
            '/images/look-11.webp',
            '/images/look-12.webp'
          ].map((src, i) => (
            <figure key={src}>
              <img
                src={src}
                alt={[
                  'Indian bridal beauty inspiration',
                  'Floral bridal hairstyle inspiration',
                  'Soft bridal makeup inspiration'
                ][i]}
              />

              <figcaption>
                {[
                  'Classic bridal beauty',
                  'Floral hair artistry',
                  'Soft bridal elegance'
                ][i]}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bridal-services">
        <div className="container">
          <SectionTitle
            eyebrow="BRIDAL SERVICES"
            title={
              <>
                The moments
                <br />
                <em>you'll remember.</em>
              </>
            }
            light
          />

          <div className="bridal-service-list">
            {[
              'Bridal makeup & hair',
              'Engagement & cocktail looks',
              'Wedding & reception styling',
              'Bridal party makeup',
              'Draping & finishing'
            ].map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                <h3>{x}</h3>
                <ArrowUpRight />
              </div>
            ))}
          </div>

          <WhatsApp>Plan your bridal consultation</WhatsApp>
        </div>
      </section>
    </>
  )
}

// CONTACT PAGE

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'Haircuts & Styling',
    date: '',
    message: ''
  })

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const submit = (e) => {
    e.preventDefault()

    const msg = [
      "Hello GlowHaus! I'd like to enquire about an appointment.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `Preferred date: ${form.date || 'Flexible'}`,
      `Message: ${form.message}`
    ].join('\n')

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <>
      <PageHero
        eyebrow="GET IN TOUCH"
        title={<>Visit <em>GlowHaus.</em></>}
        copy="Have a question, need a consultation or want to book an appointment? We're here for you."
        image="/images/salon-reception.webp"
      />

      <section className="section contact-page">
        <div className="container contact-layout">

          <div className="contact-info">
            <p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p>

            <h2>
              Let's plan your
              <br />
              <em>glow moment.</em>
            </h2>

            <p className="contact-lede">
              Send us a message with the service you're interested
              in and we'll get back to you to discuss availability.
            </p>

            <div className="contact-line">
              <MapPin />
              <div>
                <small>FIND THE STUDIO</small>
                <p>{SALON_ADDRESS}</p>
              </div>
            </div>

            <div className="contact-line">
              <Phone />
              <div>
                <small>CALL OR WHATSAPP</small>
                <p>{SALON_PHONE_DISPLAY}</p>
              </div>
            </div>

            <div className="contact-line">
              <Clock3 />
              <div>
                <small>STUDIO HOURS</small>
                <p>{SALON_HOURS}</p>
              </div>
            </div>

            <div className="contact-line">
              <ArrowRight />
              <div>
                <small>EMAIL</small>
                <p>{EMAIL_ADDRESS}</p>
              </div>
            </div>
          </div>

          <form className="booking-form" onSubmit={submit}>
            <p className="eyebrow">APPOINTMENT ENQUIRY</p>
            <h3>Let's get you booked.</h3>

            <label>
              Your name
              <input
                required
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Enter your name"
              />
            </label>

            <label>
              Phone number
              <input
                required
                name="phone"
                value={form.phone}
                onChange={update}
                placeholder="Your mobile number"
                inputMode="tel"
              />
            </label>

            <label>
              Service
              <select
                name="service"
                value={form.service}
                onChange={update}
              >
                {services.map((s) => (
                  <option key={s.id}>{s.title}</option>
                ))}
              </select>
            </label>

            <label>
              Preferred date
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={update}
                min={new Date().toISOString().slice(0, 10)}
              />
            </label>

            <label>
              Anything you'd like us to know?
              <textarea
                name="message"
                value={form.message}
                onChange={update}
                placeholder="Share your preferred look or questions"
              />
            </label>

            <button
              className="button button-gold form-submit"
              type="submit"
            >
              Continue on WhatsApp <ArrowUpRight size={15} />
            </button>

            <small className="form-note">
              This form opens WhatsApp with your enquiry.
              Your appointment is confirmed only after the studio replies.
            </small>
          </form>

        </div>
      </section>
    </>
  )
}