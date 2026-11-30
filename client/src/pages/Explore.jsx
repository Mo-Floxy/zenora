import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  BedDouble,
  CalendarDays,
  Compass,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react'
import DestinationCard from '../components/ui/DestinationCard'
import useDestinations from '../hooks/useDestinations'

const priceOptions = [
  { value: '', label: 'Any price' },
  { value: '1000', label: 'Under $1,000' },
  { value: '1500', label: 'Under $1,500' },
  { value: '2000', label: 'Under $2,000' },
  { value: '2500', label: 'Under $2,500' },
]

const sortOptions = [
  { value: 'featured', label: 'Featured order' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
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

export default function Explore() {
  const { destinations, loading, error, reload } = useDestinations()
  const [params, setParams] = useSearchParams()

  const query = params.has('q') ? params.get('q') : params.get('destination') || ''
  const continent = params.get('continent') || ''
  const category = params.get('category') || ''
  const price = params.get('price') || ''
  const sort = params.get('sort') || 'featured'
  const [queryText, setQueryText] = useState(query)

  useEffect(() => {
    setQueryText(query)
  }, [query])

  function updateParam(key, value) {
    const next = new URLSearchParams(params)
    if (value && !(key === 'sort' && value === 'featured')) next.set(key, value)
    else next.delete(key)
    if (key === 'q') next.delete('destination')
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

  const allContinents = [...new Set(destinations.map((item) => item.continent))].sort()
  const allCategories = [...new Set(destinations.map((item) => item.category))].sort()

  const needle = query.trim().toLowerCase()
  const maxPrice = Number(price) || 0
  const results = destinations
    .filter((item) => {
      const searchable = [item.name, item.country, item.continent, item.category, item.tag]
        .join(' ')
        .toLowerCase()
      return (
        (!needle || searchable.includes(needle)) &&
        (!continent || item.continent === continent) &&
        (!category || item.category === category) &&
        (!maxPrice || item.price <= maxPrice)
      )
    })
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      return 0
    })

  const checkIn = params.get('checkIn')
  const checkOut = params.get('checkOut')
  const criteria = [
    { icon: MapPin, label: 'Destination', value: params.get('destination') || query },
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
  const hasFilters = Boolean(query || continent || category || price || sort !== 'featured')

  if (error) {
    return (
      <section className="state-screen">
        <div className="container text-center">
          <span className="eyebrow justify-content-center">Destination explorer</span>
          <h1>The collection is out of view.</h1>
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
      <section className="explorer-hero">
        <div className="container-xxl explorer-hero__inner">
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow__line" aria-hidden="true" />
            Destination explorer
          </span>
          <h1>
            Places worth <em>the journey.</em>
          </h1>
          <p>
            Browse the ZENORA collection, then narrow it to the places that feel like you. Every
            price below is sample pricing for demonstration only.
          </p>

          {criteria.length > 0 && (
            <div className="explorer-criteria">
              <span className="explorer-criteria__label">Your search</span>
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
              <label className="visually-hidden" htmlFor="explorer-query">
                Search destinations
              </label>
              <input
                id="explorer-query"
                type="search"
                placeholder="Search a place, country or theme"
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

            <div className="explorer-filters">
              <label className="explorer-filter">
                <span>
                  <SlidersHorizontal size={14} aria-hidden="true" /> Continent
                </span>
                <select
                  className="explorer-filter--continent"
                  value={continent}
                  onChange={(event) => updateParam('continent', event.target.value)}
                >
                  <option value="">All continents</option>
                  {allContinents.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="explorer-filter">
                <span>Theme</span>
                <select
                  className="explorer-filter--category"
                  value={category}
                  onChange={(event) => updateParam('category', event.target.value)}
                >
                  <option value="">All themes</option>
                  {allCategories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="explorer-filter">
                <span>Budget</span>
                <select
                  className="explorer-filter--price"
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
                  className="explorer-filter--sort"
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
              <span className="eyebrow">The collection</span>
              <h2>
                {loading ? 'Finding places…' : `${results.length} ${results.length === 1 ? 'place' : 'places'} to discover`}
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
            <div className="card-grid explorer-card-grid">
              {results.map((destination, index) => (
                <DestinationCard
                  key={destination.slug}
                  destination={destination}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="explorer-empty">
              <Compass size={38} aria-hidden="true" />
              <h3>No destinations match just yet.</h3>
              <p>Try a broader search, a different theme or a higher budget.</p>
              <button type="button" className="btn btn-zenora" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          )}

          <p className="explorer-note">
            Sample destinations, descriptions and prices are for interface demonstration only. Live
            availability arrives with the REST API in Phase 4.
          </p>
        </div>
      </section>
    </>
  )
}
