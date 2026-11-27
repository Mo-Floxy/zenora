import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BedDouble, BookOpen, Compass, LockKeyhole, Map, ShieldCheck, Sparkles } from 'lucide-react'
import Reveal from '../components/ui/Reveal'

const icons = {
  compass: Compass,
  map: Map,
  bed: BedDouble,
  sparkles: Sparkles,
  book: BookOpen,
  lock: LockKeyhole,
  shield: ShieldCheck,
}

export default function StagePage({ eyebrow, title, description, phase, icon = 'compass', criteria = [] }) {
  const Icon = icons[icon] || Compass

  return (
    <section className="stage-page">
      <div className="stage-page__glow" aria-hidden="true" />
      <div className="stage-page__grid" aria-hidden="true" />
      <div className="container stage-page__inner">
        <Reveal>
          <span className="stage-page__phase">{phase}</span>
          <span className="eyebrow eyebrow--light stage-page__eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            {eyebrow}
          </span>
          <div className="stage-page__icon" aria-hidden="true">
            <Icon size={36} strokeWidth={1.4} />
          </div>
          <h1>{title}</h1>
          <p className="stage-page__description">{description}</p>

          {criteria.length > 0 && (
            <div className="stage-page__criteria">
              <span className="stage-page__criteria-label">Your search</span>
              <div className="stage-page__chips">
                {criteria.map((item) => (
                  <span key={item.label} className="stage-page__chip">
                    <small>{item.label}</small>
                    {item.value}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="stage-page__actions">
            <Link className="btn btn-zenora btn-lg" to="/">
              Back to Home <ArrowUpRight size={18} />
            </Link>
            <Link className="btn btn-ghost-light btn-lg" to="/destinations">
              Browse Destinations <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
