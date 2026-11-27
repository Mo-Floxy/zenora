import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Mail, Twitter } from 'lucide-react'
import Brand from '../ui/Brand'
import NewsletterForm from '../ui/NewsletterForm'

const exploreLinks = [
  { label: 'Explore', to: '/explore' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Hotels', to: '/hotels' },
  { label: 'Experiences', to: '/experiences' },
]

const discoverLinks = [
  { label: 'About ZENORA', to: '/about' },
  { label: 'Login', to: '/login' },
  { label: 'Privacy', to: '/legal/privacy' },
  { label: 'Terms', to: '/legal/terms' },
  { label: 'Cookies', to: '/legal/cookies' },
]

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: Instagram },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: Facebook },
  { label: 'X', href: 'https://x.com/', icon: Twitter },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: Linkedin },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-aurora" aria-hidden="true" />
      <div className="container-xxl footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>
              A considered way to discover the world. Extraordinary destinations,
              unforgettable stays and experiences beyond the ordinary.
            </p>
            <div className="social-links" aria-label="Social media">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-column">
            <h5>Explore</h5>
            <ul>
              {exploreLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h5>Discover</h5>
            <ul>
              {discoverLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column footer-column--newsletter">
            <h5>Stay inspired</h5>
            <p>Monthly travel notes, written with care.</p>
            <NewsletterForm variant="footer" idPrefix="footer-newsletter" />
          </div>
        </div>

        <div className="footer-contact">
          <span>
            <Mail size={16} /> hello@zenora.travel
          </span>
          <span>Remote-first · Serving travellers worldwide</span>
          <span>Demo contact address — not monitored during development</span>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ZENORA. Travel Beyond Limits.</p>
          <p className="footer-bottom__note">
            Phase 1 preview · Sample content, demonstration pricing only.
          </p>
          <div className="footer-bottom__links">
            <Link to="/legal/privacy">Privacy</Link>
            <Link to="/legal/terms">Terms</Link>
            <Link to="/legal/cookies">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
