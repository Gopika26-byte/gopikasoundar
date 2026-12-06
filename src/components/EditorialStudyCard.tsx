import type { LucideIcon } from "lucide-react"
import { ArrowRight, ExternalLink } from "lucide-react"
import { Link } from "react-router-dom"

export type StudyHighlight = {
  icon: LucideIcon
  value: string
  label: string
}

type Props = {
  image: string
  imageAlt: string
  imagePosition?: string
  category: string
  tone: "peach" | "lavender"
  title: string
  description: string
  highlights: StudyHighlight[]
  to: string
  notion: string
}

export function EditorialStudyCard({
  image,
  imageAlt,
  imagePosition = "center",
  category,
  tone,
  title,
  description,
  highlights,
  to,
  notion,
}: Props) {
  return (
    <article className="study-card">
      <img
        className="study-card-photo"
        src={image}
        alt={imageAlt}
        style={{ objectPosition: imagePosition }}
      />
      <div className="study-card-body">
        <p className={`study-card-category study-card-category--${tone}`}>{category}</p>
        <h3 className="study-card-title">{title}</h3>
        <p className="study-card-desc">{description}</p>
        <ul className="study-card-highlights">
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.label}>
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            )
          })}
        </ul>
        <div className="study-card-actions">
          <Link className="study-card-cta" to={to}>
            View Case Study
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a className="study-card-notion" href={notion} target="_blank" rel="noopener noreferrer">
            Read detailed case study
            <ExternalLink size={13} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  )
}
