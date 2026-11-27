import { Link } from 'react-router-dom'
import { ArrowUpRight, Compass, Heart, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import { heroImage, demoDestinations } from '../data/demo'

const principles = [
  {
    icon: Compass,
    title: 'Curiosity first',
    description: 'We favour the places and moments that reward a little more attention.',
  },
  {
    icon: Heart,
    title: 'Made personal',
    description: 'A journey should reflect the traveller, not a catalogue.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear by design',
    description: 'Honest pricing, transparent statuses and no invisible fine print.',
  },
]

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero__image" aria-hidden="true">
          <img src={heroImage} alt="" />
        </div>
        <div className="container-xxl about-hero__inner">
          <Reveal>
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow__line" aria-hidden="true" />
              About ZENORA
            </span>
            <h1>
              We make the world
              <br />
              <em>feel closer.</em>
            </h1>
            <p>
              ZENORA is a travel discovery and booking platform built around a simple belief: the
              journey should be as considered as the destination.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--light">
        <div className="container-xxl about-story">
          <Reveal className="about-story__media">
            <img src={demoDestinations[5].image} alt="Alpine landscape in Switzerland" loading="lazy" />
            <span>Switzerland · one of our sample destinations</span>
          </Reveal>
          <Reveal className="about-story__copy" delay={0.1}>
            <span className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              Our point of view
            </span>
            <h2>
              Beyond the list
              <br />
              <em>of places to see.</em>
            </h2>
            <p>
              Travel is rarely transformed by a checklist. It changes in the unplanned hours — a
              conversation over breakfast, a street you almost skipped, the moment the light turns.
              We design for those hours.
            </p>
            <p>
              Our collection brings destinations, stays and experiences together with the practical
              details that make them possible. Beautiful to browse. Clear to book. Honest about
              what is sample content and what is real.
            </p>
            <Link className="text-link" to="/explore">
              Start exploring <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container-xxl">
          <SectionHeading
            eyebrow="What we stand for"
            title={
              <>
                A better way to <em>go further.</em>
              </>
            }
            description="Three principles shape every destination, stay and story we publish."
          />
          <div className="principles-grid">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <Reveal className="principle-card" key={title} delay={index * 0.08}>
                <span className="principle-card__icon" aria-hidden="true">
                  <Icon size={23} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
