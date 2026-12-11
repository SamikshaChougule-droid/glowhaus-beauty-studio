import { Instagram, MapPin, Clock3, Phone, ArrowUpRight, Flower2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SALON_ADDRESS, SALON_HOURS, SALON_PHONE_DISPLAY, INSTAGRAM_URL } from '../config'
import WhatsApp from './WhatsApp'
export default function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div className="footer-brand">
        <Link to="/" className="logo footer-logo"><span className="logo-icon"><Flower2 size={25}/></span><span className="logo-copy">GlowHaus<small>BEAUTY & HAIR STUDIO</small></span></Link>
        <p>Beauty that feels personal.<br/>A little time, just for you.</p>
        <a className="social-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={16}/> Follow our studio <ArrowUpRight size={13}/></a>
      </div>
      <div className="footer-col"><h4>EXPLORE</h4><Link to="/about">Our story</Link><Link to="/services">Services</Link><Link to="/gallery">Our work</Link><Link to="/bridal">Bridal studio</Link></div>
      <div className="footer-col"><h4>VISIT THE STUDIO</h4><p><MapPin size={14}/>{SALON_ADDRESS}</p><p><Clock3 size={14}/>{SALON_HOURS}</p><p><Phone size={14}/>{SALON_PHONE_DISPLAY}</p></div>
      <div className="footer-book"><span>READY FOR YOUR GLOW MOMENT?</span><h3>Let's make time<br/><em>for you.</em></h3><WhatsApp>Start a conversation</WhatsApp></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} GlowHaus Beauty & Hair Studio</span><span>IMAGERY CREATED FOR THIS WEBSITE CONCEPT</span><a href="#top">BACK TO TOP ↑</a></div>
  </footer>
}
