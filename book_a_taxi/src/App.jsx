import { NavLink, Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Booking from './pages/Booking'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Services from './pages/Services'
import './App.css'

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Book a Ride', to: '/book' },
  { label: 'Contact', to: '/contact' },
]

const App = () => {
  const renderNavLink = ({ isActive }) =>
    isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand">
          <span className="brand__name">Book_A_Taxi</span>
          <span className="brand__tagline">Arrive in style with rides that match your vibe.</span>
        </div>
        <nav className="site-nav" aria-label="Main navigation">
          {navigationLinks.map((link) => (
            <NavLink key={link.to} className={renderNavLink} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <a className="site-nav__cta" href="#download">
          Get the App
        </a>
      </header>

      <main className="site-main">
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<About />} path="/about" />
          <Route element={<Services />} path="/services" />
          <Route element={<Booking />} path="/book" />
          <Route element={<Contact />} path="/contact" />
          <Route element={<Home />} path="*" />
        </Routes>
      </main>

      <footer className="site-footer" id="download">
        <div className="footer-content">
          <div>
            <span className="brand__name">Book_A_Taxi</span>
            <p>Designed for fast, friendly rides across the city.</p>
          </div>
          <div className="footer-actions">
            <a className="button button--footer" href="/book">
              Schedule a Ride
            </a>
            <a className="footer-download" href="#">
              Download on the App Store
            </a>
          </div>
        </div>
        <p className="footer-note">© {new Date().getFullYear()} Book_A_Taxi. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
