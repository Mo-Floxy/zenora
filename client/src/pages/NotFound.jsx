import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container text-center">
        <span className="not-found__code">404</span>
        <h1>This path is off the map.</h1>
        <p>Let's get you back to somewhere worth going.</p>
        <Link className="btn btn-zenora btn-lg" to="/">
          Return Home <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  )
}
