import { Link } from 'react-router-dom'
import { ArrowUpRight, Compass, Gem, Heart, Landmark, Mountain, Waves } from 'lucide-react'
import Reveal from './Reveal'

const iconMap = {
  Waves,
  Mountain,
  Gem,
  Landmark,
  Heart,
  Compass,
}

export default function ExperienceCard({ experience, index = 0 }) {
  const { slug, title, subtitle, image, icon } = experience
  const Icon = iconMap[icon] || Compass

  return (
    <Reveal delay={(index % 3) * 0.08} className="experience-card__wrap">
      <Link className="experience-card" to={`/experiences/${slug}`}>
        <img src={image} alt="" loading="lazy" />
        <span className="experience-card__scrim" aria-hidden="true" />
        <span className="experience-card__icon" aria-hidden="true">
          <Icon size={20} />
        </span>
        <span className="experience-card__content">
          <span className="experience-card__title">{title}</span>
          <span className="experience-card__subtitle">{subtitle}</span>
        </span>
        <span className="experience-card__arrow" aria-hidden="true">
          <ArrowUpRight size={19} />
        </span>
      </Link>
    </Reveal>
  )
}
