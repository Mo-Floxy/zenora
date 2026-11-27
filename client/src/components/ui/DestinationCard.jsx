import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import Reveal from './Reveal'

export default function DestinationCard({ destination, index = 0 }) {
  const { slug, name, country, description, price, duration, image, tag } = destination

  return (
    <Reveal delay={(index % 4) * 0.07} className="destination-card__wrap">
      <Link className="destination-card" to={`/destinations/${slug}`}>
        <div className="destination-card__media">
          <img src={image} alt={`${name}, ${country}`} loading="lazy" />
          <span className="destination-card__tag">{tag}</span>
          <span className="destination-card__price">
            from <strong>${price.toLocaleString()}</strong>
          </span>
        </div>
        <div className="destination-card__body">
          <div className="destination-card__meta">
            <span>
              <MapPin size={14} aria-hidden="true" /> {country}
            </span>
            <span className="destination-card__dot" aria-hidden="true" />
            <span>{duration}</span>
          </div>
          <h3>{name}</h3>
          <p>{description}</p>
          <span className="destination-card__cta">
            Explore Destination <ArrowUpRight size={17} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}
