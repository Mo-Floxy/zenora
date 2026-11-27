import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BedDouble, CalendarCheck, CalendarDays, MapPin, Search, Users } from 'lucide-react'
import { demoDestinations } from '../../data/demo'

function localISO(date) {
  const pad = (value) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

const today = localISO(new Date())
const tomorrow = localISO(new Date(Date.now() + 24 * 60 * 60 * 1000))

export default function SearchPanel() {
  const navigate = useNavigate()
  const [destination, setDestination] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [travellers, setTravellers] = useState('2')
  const [rooms, setRooms] = useState('1')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()

    if (checkIn && checkOut && checkOut <= checkIn) {
      setError('Check-out must be after check-in.')
      return
    }
    if (checkIn && checkIn < today) {
      setError('Check-in cannot be in the past.')
      return
    }

    setError('')
    const params = new URLSearchParams()
    if (destination.trim()) params.set('destination', destination.trim())
    if (checkIn) params.set('checkIn', checkIn)
    if (checkOut) params.set('checkOut', checkOut)
    params.set('travellers', travellers)
    params.set('rooms', rooms)

    navigate(`/explore?${params.toString()}`)
  }

  return (
    <form className="search-panel" onSubmit={submit} noValidate aria-label="Search journeys">
      <div className="search-panel__top">
        <div className="search-panel__heading">
          <span className="search-panel__pulse" aria-hidden="true" />
          <span>Find your next journey</span>
        </div>
        <span className="search-panel__hint">Sample availability · live inventory in Phase 4</span>
      </div>

      <div className="search-panel__fields">
        <div className="search-field search-field--destination">
          <label htmlFor="search-destination">Destination</label>
          <div className="search-field__control">
            <MapPin size={19} aria-hidden="true" />
            <input
              id="search-destination"
              type="text"
              list="zenora-destinations"
              placeholder="Where to?"
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              autoComplete="off"
            />
            <datalist id="zenora-destinations">
              {demoDestinations.map((item) => (
                <option key={item.slug} value={item.name} />
              ))}
            </datalist>
          </div>
        </div>

        <div className="search-field">
          <label htmlFor="search-checkin">Check-in</label>
          <div className="search-field__control">
            <CalendarDays size={19} aria-hidden="true" />
            <input
              id="search-checkin"
              type="date"
              min={today}
              value={checkIn}
              onChange={(event) => {
                const value = event.target.value
                setCheckIn(value)
                if (checkOut && checkOut <= value) setCheckOut('')
                setError('')
              }}
            />
          </div>
        </div>

        <div className="search-field">
          <label htmlFor="search-checkout">Check-out</label>
          <div className="search-field__control">
            <CalendarCheck size={19} aria-hidden="true" />
            <input
              id="search-checkout"
              type="date"
              min={checkIn || tomorrow}
              value={checkOut}
              onChange={(event) => {
                setCheckOut(event.target.value)
                setError('')
              }}
            />
          </div>
        </div>

        <div className="search-field search-field--small">
          <label htmlFor="search-travellers">Travellers</label>
          <div className="search-field__control">
            <Users size={19} aria-hidden="true" />
            <select
              id="search-travellers"
              value={travellers}
              onChange={(event) => setTravellers(event.target.value)}
            >
              {Array.from({ length: 10 }, (_, index) => index + 1).map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? 'traveller' : 'travellers'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="search-field search-field--small">
          <label htmlFor="search-rooms">Rooms</label>
          <div className="search-field__control">
            <BedDouble size={19} aria-hidden="true" />
            <select id="search-rooms" value={rooms} onChange={(event) => setRooms(event.target.value)}>
              {Array.from({ length: 5 }, (_, index) => index + 1).map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? 'room' : 'rooms'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button className="btn btn-zenora search-submit" type="submit">
          <Search size={19} strokeWidth={2.2} />
          <span>Search</span>
        </button>
      </div>

      {error && (
        <p className="search-panel__error" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
