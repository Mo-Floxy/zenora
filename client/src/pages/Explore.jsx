import { useSearchParams } from 'react-router-dom'
import StagePage from './StagePage'

const labels = {
  destination: 'Destination',
  checkIn: 'Check-in',
  checkOut: 'Check-out',
  travellers: 'Travellers',
  rooms: 'Rooms',
}

export default function Explore() {
  const [params] = useSearchParams()
  const criteria = Array.from(params.entries()).map(([key, value]) => ({
    label: labels[key] || key,
    value,
  }))

  return (
    <StagePage
      eyebrow="Destination explorer"
      title="Your search is ready."
      description="The explorer — with filters, sorting and an interactive map — is built in Phase 2. Your criteria are captured below and will be passed straight to the live search when it arrives."
      phase="Phase 2"
      icon="compass"
      criteria={criteria}
    />
  )
}
