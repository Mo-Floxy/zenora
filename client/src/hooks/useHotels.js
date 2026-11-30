import { useCallback, useEffect, useState } from 'react'
import { getHotels } from '../services/catalog'

/** Loads the sample stay collection through the API-ready service layer. */
export default function useHotels() {
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setHotels(await getHotels())
    } catch {
      setError('We could not load the stays right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { hotels, loading, error, reload: load }
}
