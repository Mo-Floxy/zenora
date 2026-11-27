import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Brand from '../ui/Brand'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Explore', to: '/explore' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Hotels', to: '/hotels' },
  { label: 'Experiences', to: '/experiences' },
  { label: 'About', to: '/about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="container-xxl site-header__inner">
        <Brand onClick={() => setOpen(false)} />

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="header-login" to="/login">
            Login
          </Link>
          <Link className="btn btn-zenora btn-sm header-cta" to="/explore">
            Start Exploring <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="zenora-mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="zenora-mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile navigation">
              {links.map((item, index) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `mobile-link ${isActive ? 'is-active' : ''}`}
                >
                  <span className="mobile-link__index">0{index + 1}</span>
                  <span>{item.label}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </NavLink>
              ))}
            </nav>
            <div className="mobile-menu__actions">
              <Link className="btn btn-outline-light btn-zenora-outline" to="/login">
                Login
              </Link>
              <Link className="btn btn-zenora" to="/explore">
                Start Exploring <ArrowUpRight size={17} />
              </Link>
            </div>
            <p className="mobile-menu__foot">ZENORA — Travel Beyond Limits.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
