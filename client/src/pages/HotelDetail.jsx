import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  Car,
  Check,
  Clock,
  Coffee,
  Eye,
  MapPin,
  Sparkles,
  Star,
  Users,
  Wallet,
  Waves,
  Wifi,
} from 'lucide-react'
import HotelCard from '../components/ui/HotelCard'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { getHotel, getHotels } from '../services/catalog'

const amenityIcons = {
  'Private pool': Waves,
  'Breakfast included': Coffee,
  'Airport transfer': Car,
  Spa: Sparkles,
  'Free Wi-Fi': Wifi,
  'Central location': MapPin,
  'Sea view': Eye,
  'Family friendly': Users,
}

export default function HotelDetail() {
  const { slug } = useParams()
  const [hotel, setHotel] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)

    Promise.all([getHotel(slug), getHotels()])
      .then(([item, all]) => {
        if (!active) return
        setHotel(item)
        if (!item) {
          setRelated([])
          return
        }
        const sameDestination = all.filter(
          (entry) => entry.slug !== slug && entry.destination === item.destination,
        )
        const otherStays = all.filter(
          (entry) => entry.slug !== slug && entry.destination !== item.destination,
        )
        setRelated([...sameDestination, ...otherStays].slice(0, 3))
      })
      .catch(() => {
        if (active) {
          setHotel(null)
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
          <span className="eyebrow justify-content-center">Stay details</span>
          <h1>Opening the stay…</h1>
        </div>
      </section>
    )
  }

  if (!hotel) {
    return (
      <section className="state-screen">
        <div className="container text-center">
          <span className="eyebrow justify-content-center">Stay details</span>
          <h1>That stay isn’t in the collection.</h1>
          <p>Browse the sample stays to find another place worth waking up in.</p>
          <Link className="btn btn-zenora" to="/hotels">
            All stays <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    )
  }

  const gallery = hotel.gallery?.length ? hotel.gallery : [hotel.image]
  const amenities = hotel.amenities || []

  return (
    <article className="hotel-detail">
      <section className="destination-hero hotel-hero">
        <div className="destination-hero__media" aria-hidden="true">
          <img src={hotel.image} alt="" />
        </div>
        <div className="container-xxl destination-hero__inner">
          <Link className="destination-hero__back" to="/hotels">
            <ArrowLeft size={16} aria-hidden="true" /> All stays
          </Link>
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow__line" aria-hidden="true" />
            {hotel.type}
          </span>
          <h1 className="hotel-detail__title">{hotel.name}</h1>
          <div className="destination-hero__meta">
            <span>
              <MapPin size={15} aria-hidden="true" /> {hotel.destination}
            </span>
            <span>
              <BedDouble size={15} aria-hidden="true" /> {hotel.type}
            </span>
            <span>
              <Star size={15} fill="currentColor" aria-hidden="true" /> {hotel.rating.toFixed(1)} (
              {hotel.reviews} reviews)
            </span>
            <span>
              <Users size={15} aria-hidden="true" /> Sleeps {hotel.capacity}
            </span>
          </div>
          <p className="destination-hero__intro">{hotel.description}</p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container-xxl destination-overview hotel-overview">
          <Reveal className="destination-overview__copy">
            <span className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              The stay
            </span>
            <h2>
              Rest easy. <em>Wake inspired.</em>
            </h2>
            <p className="destination-overview__lead">{hotel.overview}</p>
            <h3>Why this stay</h3>
            <ul className="highlight-list">
              {hotel.highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={17} aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="destination-facts hotel-facts" delay={0.1}>
            <span className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              At a glance
            </span>
            <dl className="destination-facts__list">
              <div>
                <dt>
                  <Wallet size={16} aria-hidden="true" /> Indicative rate
                </dt>
                <dd>From ${hotel.price.toLocaleString()} / night</dd>
              </div>
              <div>
                <dt>
                  <Star size={16} aria-hidden="true" /> Guest rating
                </dt>
                <dd>
                  {hotel.rating.toFixed(1)} / 5 · {hotel.reviews} reviews
                </dd>
              </div>
              <div>
                <dt>
                  <Clock size={16} aria-hidden="true" /> Check-in
                </dt>
                <dd>{hotel.policies?.checkIn}</dd>
              </div>
              <div>
                <dt>
                  <CalendarDays size={16} aria-hidden="true" /> Check-out
                </dt>
                <dd>{hotel.policies?.checkOut}</dd>
              </div>
              <div>
                <dt>
                  <Check size={16} aria-hidden="true" /> Cancellation
                </dt>
                <dd>{hotel.policies?.cancellation}</dd>
              </div>
            </dl>
            <Link
              className="btn btn-zenora destination-facts__cta"
              to={`/explore?destination=${encodeURIComponent(hotel.destination)}`}
            >
              Explore this destination <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link text-link--light hotel-facts__link" to={`/destinations/${hotel.destinationSlug}`}>
              Read the destination guide <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <p className="destination-facts__note">
              Sample property, rates and policies only — no live availability or confirmed bookings.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container-xxl">
          <SectionHeading
            eyebrow="Comforts"
            title={
              <>
                The details that <em>make the stay.</em>
              </>
            }
            description="A snapshot of the comforts included in this sample property."
          />
          <div className="amenity-grid">
            {amenities.map((amenity, index) => {
              const Icon = amenityIcons[amenity] || Check
              return (
                <Reveal className="amenity-card" key={amenity} delay={index * 0.06}>
                  <span className="amenity-card__icon" aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <span>{amenity}</span>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container-xxl">
          <SectionHeading
            eyebrow="Room guide"
            title={
              <>
                Choose your <em>point of view.</em>
              </>
            }
            description="Sample room types, views and indicative nightly rates."
          />
          <div className="room-grid">
            {hotel.rooms.map((room, index) => (
              <Reveal className="room-card" key={room.name} delay={index * 0.08}>
                <span className="room-card__eyebrow">{room.view}</span>
                <h3>{room.name}</h3>
                <div className="room-card__meta">
                  <span>{room.size}</span>
                  <span>Sleeps {room.sleeps}</span>
                </div>
                <ul className="room-card__list">
                  {room.perks.map((perk) => (
                    <li key={perk}>
                      <Check size={15} aria-hidden="true" /> {perk}
                    </li>
                  ))}
                </ul>
                <div className="room-card__price">
                  from <strong>${room.price.toLocaleString()}</strong> / night
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container-xxl">
          <SectionHeading
            eyebrow="A closer look"
            title={
              <>
                See the <em>atmosphere.</em>
              </>
            }
            description="Three glimpses of the property, from the first view to the quiet details."
          />
          <div className="destination-gallery hotel-gallery">
            {gallery.map((image, index) => (
              <Reveal
                className={`destination-gallery__item destination-gallery__item--${index + 1}`}
                key={`${image}-${index}`}
                delay={index * 0.08}
              >
                <img src={image} alt={`${hotel.name}, view ${index + 1}`} loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container-xxl">
          <SectionHeading
            eyebrow="More places to stay"
            title={
              <>
                Keep the journey <em>going.</em>
              </>
            }
            description="More sample properties from the ZENORA stay collection."
            action={{ label: 'All stays', to: '/hotels' }}
          />
          <div className="card-grid">
            {related.map((item, index) => (
              <HotelCard key={item.slug} hotel={item} index={index} />
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
