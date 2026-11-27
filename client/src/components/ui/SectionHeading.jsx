import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, action, light = false }) {
  return (
    <Reveal className={`section-heading ${light ? 'section-heading--light' : ''}`}>
      <div className="section-heading__copy">
        <span className="eyebrow">
          <span className="eyebrow__line" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action && (
        <Link className="text-link" to={action.to}>
          {action.label} <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      )}
    </Reveal>
  )
}
