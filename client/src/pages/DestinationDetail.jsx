import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock,
  Compass,
  MapPin,
  Wallet,
} from 'lucide-react'
import DestinationCard from '../components/ui/DestinationCard'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { getDestination, getDestinations } from '../services/catalog'

export default function DestinationDetail() {
  const { slug } = useParams()
  const [destination, setDestination] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)

    Promise.all([getDestination(slug), getDestinations()])
      .then(([item, all]) => {
        if (!active) return
        setDestination(item)
        if (!item) {
          setRelated([])
          return
        }
        const sameTheme = all.filter((entry) => entry.slug !== slug && entry.category === item.category)
        const otherThemes = all.filter((entry) => entry.slug !== slug && entry.category !== item.category)
        setRelated([...sameTheme, ...otherThemes].slice(0, 3))
      })
      .catch(() => {
        if (active) {
          setDestination(null)
          setRelated([])
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug])

  if (loading) {
    return (
      <section className="state-screen" aria-busy="true">
        <div className="container text-center">
          <span className="eyebrow justify-content-center">Destination guide</span>
          <h1>Opening the guide…</h1>
        </div>
      </section>
    )
  }

  if (!destination) {
    return (
      <section className="state-screen">
        <div className="container text-center">
          <span className="eyebrow justify-content-center">Destination guide</span>
          <h1>That place isn’t in the collection.</h1>
          <p>Explore the full sample collection to find somewhere else worth the journey.</p>
          <Link className="btn btn-zenora" to="/destinations">
            All destinations <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    )
  }

  const gallery = destination.gallery?.length ? destination.gallery : [destination.image]

  return (
    <article className="destination-detail">
      <section className="destination-hero">
        <div className="destination-hero__media" aria-hidden="true">
          <img src={destination.image} alt="" />
        </div>
        <div className="container-xxl destination-hero__inner">
          <Link className="destination-hero__back" to="/destinations">
            <ArrowLeft size={16} aria-hidden="true" /> All destinations
          </Link>
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow__line" aria-hidden="true" />
            {destination.category}
          </span>
          <h1 className="destination-detail__title">{destination.name}</h1>
          <div className="destination-hero__meta">
            <span>
              <MapPin size={15} aria-hidden="true" /> {destination.country}
            </span>
            <span>
              <Clock size={15} aria-hidden="true" /> {destination.duration}
            </span>
            <span>
              <Compass size={15} aria-hidden="true" /> {destination.tag}
            </span>
          </div>
          <p className="destination-hero__intro">{destination.description}</p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container-xxl destination-overview">
          <Reveal className="destination-overview__copy">
            <span className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              The destination
            </span>
            <h2>
              See it. Feel it. <em>Remember it.</em>
            </h2>
            <p className="destination-overview__lead">{destination.overview}</p>
            <h3>Where to begin</h3>
            <ul className="highlight-list">
              {destination.highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={17} aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="destination-facts" delay={0.1}>
            <span className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              At a glance
            </span>
            <dl className="destination-facts__list">
              <div>
                <dt>
                  <Wallet size={16} aria-hidden="true" /> Indicative price
                </dt>
                <dd>From ${destination.price.toLocaleString()}</dd>
              </div>
              <div>
                <dt>
                  <Clock size={16} aria-hidden="true" /> Suggested stay
                </dt>
                <dd>{destination.duration}</dd>
              </div>
              <div>
                <dt>
                  <CalendarDays size={16} aria-hidden="true" /> Best time to go
                </dt>
                <dd>{destination.bestTime}</dd>
              </div>
              <div>
                <dt>
                  <Compass size={16} aria-hidden="true" /> Getting around
                </dt>
                <dd>{destination.gettingAround}</dd>
              </div>
            </dl>
            <Link
              className="btn btn-zenora destination-facts__cta"
              to={`/explore?destination=${encodeURIComponent(destination.name)}`}
            >
              Explore journeys here <ArrowUpRight size={17} />
            </Link>
            <p className="destination-facts__note">
              Sample guide content and indicative pricing only — no live availability or bookings.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container-xxl">
          <SectionHeading
            eyebrow="A closer look"
            title={
              <>
                A little <em>of everything.</em>
              </>
            }
            description="Three glimpses of the place, from the first view to the details you remember."
          />
          <div className="destination-gallery">
            {gallery.map((image, index) => (
              <Reveal
                className={`destination-gallery__item destination-gallery__item--${index + 1}`}
                key={`${image}-${index}`}
                delay={index * 0.08}
              >
                <img
                  src={image}
                  alt={`${destination.name}, view ${index + 1}`}
                  loading="lazy"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container-xxl">
          <SectionHeading
            eyebrow="Keep exploring"
            title={
              <>
                Nearby in <em>spirit.</em>
              </>
            }
            description="More sample destinations from the ZENORA collection."
            action={{ label: 'All destinations', to: '/destinations' }}
          />
          <div className="card-grid">
            {related.map((item, index) => (
              <DestinationCard key={item.slug} destination={item} index={index} />
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
