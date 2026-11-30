import { useCallback, useEffect, useState } from 'react'
import { getDestinations } from '../services/catalog'

/** Loads the catalog through the service layer so Phase 4 needs no page rewrite. */
export default function useDestinations() {
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setDestinations(await getDestinations())
    } catch {
      setError('We could not load the destinations right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { destinations, loading, error, reload: load }
}
