import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { FloatingWhatsApp } from './components/WhatsApp'
import { Home, About, Services, Gallery, Bridal, Contact } from './pages'
function ScrollToTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo({top:0,behavior:'auto'})},[pathname]);return null}
function Layout(){return <><ScrollToTop/><Navbar/><main id="top"><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/bridal" element={<Bridal/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/><FloatingWhatsApp/></>}
export default function App(){return <BrowserRouter><Layout/></BrowserRouter>}
