import { Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="header-logo">NPK Solutions</Link>
      <nav className="header-nav">
        <Link to="/services">Services</Link>
        <Link to="/portfolio">Portfolio</Link>
        <Link to="/about">About</Link>
        <Link to="/contact" className="header-cta">Hire Us</Link>
      </nav>
    </header>
  )
}
