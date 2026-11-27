import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

export default function StoryCard({ story, index = 0, featured = false }) {
  const { slug, category, title, excerpt, readTime, image } = story

  return (
    <Reveal delay={index * 0.08} className={`story-card__wrap ${featured ? 'story-card__wrap--featured' : ''}`}>
      <Link className={`story-card ${featured ? 'story-card--featured' : ''}`} to={`/journal/${slug}`}>
        <div className="story-card__media">
          <img src={image} alt="" loading="lazy" />
        </div>
        <div className="story-card__body">
          <div className="story-card__meta">
            <span>{category}</span>
            <span aria-hidden="true">·</span>
            <span>{readTime}</span>
          </div>
          <h3>{title}</h3>
          <p>{excerpt}</p>
          <span className="story-card__link">
            Read story <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}
