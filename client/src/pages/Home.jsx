import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, Gem, Route, ShieldCheck, Sparkles } from 'lucide-react'
import SearchPanel from '../components/search/SearchPanel'
import SectionHeading from '../components/ui/SectionHeading'
import DestinationCard from '../components/ui/DestinationCard'
import ExperienceCard from '../components/ui/ExperienceCard'
import StoryCard from '../components/ui/StoryCard'
import NewsletterForm from '../components/ui/NewsletterForm'
import Reveal from '../components/ui/Reveal'
import { getDestinations, getExperiences, getHeroImage, getStories } from '../services/catalog'
import { heroImage } from '../data/demo'

const whyItems = [
  {
    icon: Compass,
    title: 'Carefully selected destinations',
    description: 'Every place earns its place. No filler, no endless scrolling through the ordinary.',
  },
  {
    icon: Sparkles,
    title: 'Exceptional experiences',
    description: 'Moments with substance — designed to be felt, not just photographed.',
  },
  {
    icon: Route,
    title: 'Easy trip planning',
    description: 'From first idea to final detail, one calm place for the whole journey.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure, transparent bookings',
    description: 'Clear pricing, documented statuses and no surprises at the last minute.',
  },
  {
    icon: Gem,
    title: 'Recommendations that know you',
    description: 'A collection that learns how you love to travel, and suggests accordingly.',
  },
]

export default function Home() {
  const [destinations, setDestinations] = useState([])
  const [experiences, setExperiences] = useState([])
  const [stories, setStories] = useState([])
  const [hero, setHero] = useState(heroImage)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [destinationData, experienceData, storyData, heroData] = await Promise.all([
        getDestinations(),
        getExperiences(),
        getStories(),
        getHeroImage(),
      ])
      setDestinations(destinationData)
      setExperiences(experienceData)
      setStories(storyData)
      setHero(heroData)
    } catch {
      setError('We could not load the collection right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 800], [0, 130])
  const heroScale = useTransform(scrollY, [0, 800], [1, 1.12])

  if (error) {
    return (
      <section className="state-screen">
        <div className="container text-center">
          <span className="eyebrow justify-content-center">Something went wrong</span>
          <h1>We lost the view for a moment.</h1>
          <p>{error}</p>
          <button type="button" className="btn btn-zenora" onClick={load}>
            Try again
          </button>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <motion.div className="hero__background" style={{ y: heroY, scale: heroScale }}>
          <img src={hero} alt="Northern lights over a quiet alpine landscape" />
        </motion.div>
        <div className="hero__veil" aria-hidden="true" />
        <div className="hero__aurora hero__aurora--one" aria-hidden="true" />
        <div className="hero__aurora hero__aurora--two" aria-hidden="true" />

        <div className="container-xxl hero__inner">
          <motion.div
            className="hero__copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero__eyebrow">
              <span className="hero__eyebrow-dot" aria-hidden="true" />
              ZENORA · Travel Beyond Limits.
            </span>
            <h1 id="hero-title">
              Your World.
              <br />
              <em>Without Limits.</em>
            </h1>
            <p>
              Discover extraordinary destinations, unforgettable stays and experiences that take you
              beyond the ordinary.
            </p>
            <div className="hero__actions">
              <Link className="btn btn-zenora btn-lg" to="/destinations">
                Explore Destinations <ArrowUpRight size={18} />
              </Link>
              <Link className="btn hero__ghost btn-lg" to="/about">
                Our Philosophy <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="hero__search-wrap"
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <SearchPanel />
          </motion.div>
        </div>

        <div className="hero__side-note" aria-hidden="true">
          08 CURATED DESTINATIONS · 06 EXPERIENCE THEMES
        </div>
        <a className="hero__scroll" href="#trending" aria-label="Scroll to trending destinations">
          <span>Scroll</span>
          <ArrowDown size={16} />
        </a>
      </section>

      <div className="marquee-strip" aria-label="ZENORA values">
        <div className="container-xxl marquee-strip__inner">
          <span>Curated with intention</span>
          <span aria-hidden="true">✦</span>
          <span>Designed for the curious</span>
          <span aria-hidden="true">✦</span>
          <span>Built for the journey</span>
          <span aria-hidden="true">✦</span>
          <span>Travel Beyond Limits.</span>
        </div>
      </div>

      <section className="section section--light" id="trending">
        <div className="container-xxl">
          <SectionHeading
            eyebrow="01 / Trending destinations"
            title={
              <>
                Some places <em>change you.</em>
              </>
            }
            description="Handpicked corners of the world, ready for your next chapter."
            action={{ label: 'View all destinations', to: '/destinations' }}
          />
          {loading ? (
            <div className="card-grid" aria-busy="true">
              {Array.from({ length: 8 }, (_, index) => (
                <div className="skeleton-card" key={index} />
              ))}
            </div>
          ) : (
            <div className="card-grid">
              {destinations.map((destination, index) => (
                <DestinationCard key={destination.slug} destination={destination} index={index} />
              ))}
            </div>
          )}
          <Reveal className="section-footnote">
            <p>
              Prices shown are illustrative sample pricing for demonstration only. No live
              availability or inventory is represented.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark why-section">
        <div className="why-section__glow" aria-hidden="true" />
        <div className="container-xxl why-grid">
          <Reveal className="why-intro">
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow__line" aria-hidden="true" />
              02 / Why ZENORA
            </span>
            <h2>
              Travel, considered
              <br />
              <em>from every angle.</em>
            </h2>
            <p>
              We believe the best journeys are shaped as much by how they feel as by where they go.
              ZENORA brings discovery, planning and booking into one beautifully deliberate place.
            </p>
            <Link className="text-link text-link--light" to="/about">
              Our approach <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="why-items">
            {whyItems.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal className="why-item" key={item.title} delay={index * 0.06}>
                  <span className="why-item__icon" aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <div className="why-item__copy">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span className="why-item__number" aria-hidden="true">
                    0{index + 1}
                  </span>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section--soft experience-section">
        <div className="container-xxl">
          <SectionHeading
            eyebrow="03 / Featured experiences"
            title={
              <>
                Find your kind of <em>extraordinary.</em>
              </>
            }
            description="Six ways to see the world, each curated with the same obsessive care."
            action={{ label: 'All experiences', to: '/experiences' }}
          />
          {loading ? (
            <div className="experience-grid" aria-busy="true">
              {Array.from({ length: 6 }, (_, index) => (
                <div className="skeleton-experience" key={index} />
              ))}
            </div>
          ) : (
            <div className="experience-grid">
              {experiences.map((experience, index) => (
                <ExperienceCard key={experience.slug} experience={experience} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section section--light inspiration-section">
        <div className="container-xxl">
          <SectionHeading
            eyebrow="04 / Travel inspiration"
            title={
              <>
                Stories for the <em>journey ahead.</em>
              </>
            }
            description="Guides, journals and notes from the road — for the traveller who reads before they pack."
            action={{ label: 'Start exploring', to: '/explore' }}
          />
          {loading ? (
            <div className="story-grid" aria-busy="true">
              {Array.from({ length: 3 }, (_, index) => (
                <div className="skeleton-story" key={index} />
              ))}
            </div>
          ) : (
            <div className="story-grid">
              {stories.map((story, index) => (
                <StoryCard key={story.slug} story={story} index={index} featured={index === 0} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="newsletter-section">
        <div className="newsletter-section__glow" aria-hidden="true" />
        <div className="container-xxl newsletter-inner">
          <Reveal className="newsletter-copy">
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow__line" aria-hidden="true" />
              05 / Stay inspired
            </span>
            <h2>Let the World Inspire Your Next Journey.</h2>
            <p>
              One thoughtful email a month: new destinations, honest guides and the occasional
              reason to book a one-way ticket.
            </p>
          </Reveal>
          <Reveal className="newsletter-form-wrap" delay={0.12}>
            <NewsletterForm idPrefix="home-newsletter" />
          </Reveal>
        </div>
      </section>
    </>
  )
}
