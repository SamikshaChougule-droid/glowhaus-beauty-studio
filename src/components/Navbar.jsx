import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Flower2 } from 'lucide-react'
import WhatsApp from './WhatsApp'

const links = [['Home','/'],['About','/about'],['Services','/services'],['Our Work','/gallery'],['Bridal','/bridal'],['Contact','/contact']]
export default function Navbar() {
  const [open,setOpen] = useState(false)
  const navItems = links.map(([label,path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)
  return <header className="header">
    <div className="top-note">A BEAUTY SPACE DESIGNED AROUND YOU <span>✦</span> VIRAR · MAHARASHTRA</div>
    <nav className="nav container">
      <NavLink to="/" className="logo" onClick={() => setOpen(false)}>
        <span className="logo-icon"><Flower2 size={25} strokeWidth={1.2}/></span>
        <span className="logo-copy">GlowHaus<small>BEAUTY & HAIR STUDIO</small></span>
      </NavLink>
      <div className="nav-links">{navItems}</div>
      <div className="nav-action"><WhatsApp>Book Appointment</WhatsApp></div>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </nav>
    {open && <div className="mobile-nav">{navItems}<WhatsApp className="mobile-book">Book Appointment</WhatsApp></div>}
  </header>
}
