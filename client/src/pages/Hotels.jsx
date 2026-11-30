import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  BedDouble,
  CalendarDays,
  MapPin,
  RotateCcw,
  Search,
  Users,
  X,
} from 'lucide-react'
import HotelCard from '../components/ui/HotelCard'
import useHotels from '../hooks/useHotels'

const priceOptions = [
  { value: '', label: 'Any price' },
  { value: '700', label: 'Under $700' },
  { value: '1000', label: 'Under $1,000' },
  { value: '1500', label: 'Under $1,500' },
  { value: '2500', label: 'Under $2,500' },
]

const guestOptions = [
  { value: '', label: 'Any guests' },
  { value: '2', label: '2+ guests' },
  { value: '4', label: '4+ guests' },
  { value: '6', label: '6+ guests' },
]

const ratingOptions = [
  { value: '', label: 'Any rating' },
  { value: '4', label: '4.0 and above' },
  { value: '4.5', label: '4.5 and above' },
  { value: '4.8', label: '4.8 and above' },
]

const sortOptions = [
  { value: 'featured', label: 'Featured order' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Guest rating' },
  { value: 'name', label: 'Name: A to Z' },
]

function shortDate(value) {
  if (!value) return ''
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`))
}

export default function Hotels() {
  const { hotels, loading, error, reload } = useHotels()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const [queryText, setQueryText] = useState(query)

  useEffect(() => {
    setQueryText(query)
  }, [query])

  function updateParam(key, value) {
    const next = new URLSearchParams(params)
    if (value && !(key === 'sort' && value === 'featured')) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  function resetFilters() {
    const next = new URLSearchParams()
    for (const key of ['destination', 'checkIn', 'checkOut', 'travellers', 'rooms']) {
      if (params.has(key)) next.set(key, params.get(key))
    }
    setParams(next, { replace: true })
    setQueryText('')
  }

  const destination = params.get('destination') || ''
  const type = params.get('type') || ''
  const amenity = params.get('amenity') || ''
  const guests = params.get('guests') || ''
  const minRating = Number(params.get('rating')) || 0
  const price = params.get('price') || ''
  const maxPrice = Number(price) || 0
  const sort = params.get('sort') || 'featured'

  const allDestinations = [...new Set(hotels.map((item) => item.destination))].sort()
  const allTypes = [...new Set(hotels.map((item) => item.type))].sort()
  const allAmenities = [...new Set(hotels.flatMap((item) => item.amenities))].sort()

  const needle = query.trim().toLowerCase()
  const results = hotels
    .filter((item) => {
      const searchable = [
        item.name,
        item.destination,
        item.country,
        item.type,
        item.tag,
        item.amenities.join(' '),
      ]
        .join(' ')
        .toLowerCase()
      return (
        (!needle || searchable.includes(needle)) &&
        (!destination || item.destination === destination) &&
        (!type || item.type === type) &&
        (!amenity || item.amenities.includes(amenity)) &&
        (!guests || item.capacity >= Number(guests)) &&
        (!minRating || item.rating >= minRating) &&
        (!maxPrice || item.price <= maxPrice)
      )
    })
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'name') return a.name.localeCompare(b.name)
      return 0
    })

  const checkIn = params.get('checkIn')
  const checkOut = params.get('checkOut')
  const criteria = [
    { icon: MapPin, label: 'Destination', value: destination },
    {
      icon: CalendarDays,
      label: 'Dates',
      value: checkIn
        ? checkOut
          ? `${shortDate(checkIn)} – ${shortDate(checkOut)}`
          : `From ${shortDate(checkIn)}`
        : '',
    },
    { icon: Users, label: 'Travellers', value: params.get('travellers') },
    { icon: BedDouble, label: 'Rooms', value: params.get('rooms') },
  ].filter((item) => item.value)
  const hasFilters = Boolean(
    query || destination || type || amenity || guests || minRating || maxPrice || sort !== 'featured',
  )

  if (error) {
    return (
      <section className="state-screen">
        <div className="container text-center">
          <span className="eyebrow justify-content-center">Stay collection</span>
          <h1>The stays are out of view.</h1>
          <p>{error}</p>
          <button type="button" className="btn btn-zenora" onClick={reload}>
            Try again
          </button>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="explorer-hero hotels-hero">
        <div className="container-xxl explorer-hero__inner">
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow__line" aria-hidden="true" />
            Stay collection
          </span>
          <h1>
            Stay somewhere <em>extraordinary.</em>
          </h1>
          <p>
            From overwater villas to quiet city addresses, find a place that makes the journey feel
            as considered as the destination. Prices are sample rates per night.
          </p>

          {criteria.length > 0 && (
            <div className="explorer-criteria">
              <span className="explorer-criteria__label">Your journey</span>
              <div className="explorer-criteria__chips">
                {criteria.map(({ icon: Icon, label, value }) => (
                  <span className="explorer-criteria__chip" key={label}>
                    <Icon size={14} aria-hidden="true" />
                    <span>
                      {label}: <strong>{value}</strong>
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section section--soft explorer-results">
        <div className="container-xxl">
          <div className="explorer-controls">
            <form
              className="explorer-search"
              onSubmit={(event) => {
                event.preventDefault()
                updateParam('q', queryText.trim())
              }}
              role="search"
            >
              <Search size={19} aria-hidden="true" />
              <label className="visually-hidden" htmlFor="hotel-query">
                Search stays
              </label>
              <input
                id="hotel-query"
                type="search"
                placeholder="Search a stay, place or comfort"
                value={queryText}
                onChange={(event) => setQueryText(event.target.value)}
              />
              {queryText && (
                <button
                  type="button"
                  className="explorer-search__clear"
                  aria-label="Clear search"
                  onClick={() => {
                    setQueryText('')
                    updateParam('q', '')
                  }}
                >
                  <X size={16} />
                </button>
              )}
              <button className="btn btn-zenora btn-sm" type="submit">
                Search
              </button>
            </form>

            <div className="explorer-filters hotel-filters">
              <label className="explorer-filter">
                <span>Destination</span>
                <select
                  className="hotel-filter--destination"
                  value={destination}
                  onChange={(event) => updateParam('destination', event.target.value)}
                >
                  <option value="">All destinations</option>
                  {allDestinations.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="explorer-filter">
                <span>Accommodation</span>
                <select
                  className="hotel-filter--type"
                  value={type}
                  onChange={(event) => updateParam('type', event.target.value)}
                >
                  <option value="">All stays</option>
                  {allTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="explorer-filter">
                <span>Amenity</span>
                <select
                  className="hotel-filter--amenity"
                  value={amenity}
                  onChange={(event) => updateParam('amenity', event.target.value)}
                >
                  <option value="">Any amenity</option>
                  {allAmenities.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="explorer-filter">
                <span>Guests</span>
                <select
                  className="hotel-filter--guests"
                  value={guests}
                  onChange={(event) => updateParam('guests', event.target.value)}
                >
                  {guestOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="explorer-filter">
                <span>Rating</span>
                <select
                  className="hotel-filter--rating"
                  value={params.get('rating') || ''}
                  onChange={(event) => updateParam('rating', event.target.value)}
                >
                  {ratingOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="explorer-filter">
                <span>Budget</span>
                <select
                  className="hotel-filter--price"
                  value={price}
                  onChange={(event) => updateParam('price', event.target.value)}
                >
                  {priceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="explorer-filter">
                <span>Sort by</span>
                <select
                  className="hotel-filter--sort"
                  value={sort}
                  onChange={(event) => updateParam('sort', event.target.value)}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="explorer-results__head">
            <div>
              <span className="eyebrow">The stay collection</span>
              <h2>
                {loading
                  ? 'Finding stays…'
                  : `${results.length} ${results.length === 1 ? 'stay' : 'stays'} to consider`}
              </h2>
            </div>
            {hasFilters && (
              <button type="button" className="explorer-reset" onClick={resetFilters}>
                <RotateCcw size={15} aria-hidden="true" /> Reset filters
              </button>
            )}
          </div>

          {loading ? (
            <div className="card-grid" aria-busy="true">
              {Array.from({ length: 8 }, (_, index) => (
                <div className="skeleton-card" key={index} />
              ))}
            </div>
          ) : results.length > 0 ? (
            <div className="card-grid hotel-card-grid">
              {results.map((hotel, index) => (
                <HotelCard key={hotel.slug} hotel={hotel} index={index} />
              ))}
            </div>
          ) : (
            <div className="explorer-empty">
              <BedDouble size={38} aria-hidden="true" />
              <h3>No stays match just yet.</h3>
              <p>Try another destination, a different comfort or a higher budget.</p>
              <button type="button" className="btn btn-zenora" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          )}

          <p className="explorer-note">
            Sample properties, ratings and rates are for interface demonstration only. Live
            availability and confirmed bookings arrive with the REST API in Phase 4.
          </p>
        </div>
      </section>
    </>
  )
}
