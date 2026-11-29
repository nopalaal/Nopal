import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../css/navbar.css'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Saat digeser ke bawah, beri sedikit efek latar belakang agar tetap terbaca di section putih
      if (window.scrollY > 30) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <nav className="navbar-container">
        {/* Brand Logo */}
        <div className="navbar-logo">
          <Link to="/">NOPAL<span>WEST</span></Link>
        </div>

        {/* Center Navigation Links */}
        <ul className="nav-menu">
          <li><Link to="/" className="active">HOME</Link></li>
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#experience">EXPERIENCE</a></li>
          <li><a href="#works">WORKS</a></li>
          <li><a href="#contact">CONTACT ME</a></li>
        </ul>

        {/* Call-to-action button */}
        <div className="navbar-action">
          <a href="#contact" className="btn-hire">
            HIRE ME <span className="arrow-icon">↗</span>
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
