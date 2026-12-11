import { MessageCircle, ArrowUpRight } from 'lucide-react'
import { WHATSAPP_NUMBER } from '../config'

export function whatsappUrl(message = 'Hello GlowHaus! I would like to enquire about an appointment.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
export default function WhatsApp({ children = 'Book an appointment', className = '', arrow = true }) {
  return <a className={`button button-gold ${className}`} href={whatsappUrl()} target="_blank" rel="noreferrer">
    <MessageCircle size={16} /> {children} {arrow && <ArrowUpRight size={15} />}
  </a>
}
export function FloatingWhatsApp() {
  return <a className="whatsapp-float" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chat with GlowHaus on WhatsApp"><MessageCircle size={22}/></a>
}
