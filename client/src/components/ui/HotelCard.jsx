import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Star } from 'lucide-react'
import Reveal from './Reveal'

export default function HotelCard({ hotel, index = 0 }) {
  const {
    slug,
    name,
    destination,
    type,
    price,
    rating,
    reviews,
    image,
    tag,
    amenities,
  } = hotel

  return (
    <Reveal delay={(index % 4) * 0.07} className="hotel-card__wrap">
      <Link className="hotel-card" to={`/hotels/${slug}`}>
        <div className="hotel-card__media">
          <img src={image} alt={`${name}, ${destination}`} loading="lazy" />
          <span className="hotel-card__tag">{tag}</span>
          <span className="hotel-card__rating" aria-label={`Rated ${rating} from ${reviews} reviews`}>
            <Star size={13} fill="currentColor" aria-hidden="true" />
            {rating.toFixed(1)} <small>({reviews})</small>
          </span>
        </div>
        <div className="hotel-card__body">
          <div className="hotel-card__meta">
            <span>
              <MapPin size={14} aria-hidden="true" /> {destination}
            </span>
            <span className="hotel-card__dot" aria-hidden="true" />
            <span>{type}</span>
          </div>
          <h3>{name}</h3>
          <p>{amenities.slice(0, 3).join(' · ')}</p>
          <div className="hotel-card__foot">
            <span className="hotel-card__price">
              from <strong>${price.toLocaleString()}</strong> / night
            </span>
            <span className="hotel-card__cta">
              View stay <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  )
}
