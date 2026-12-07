import type { LucideIcon } from "lucide-react"
import { ArrowRight, Award, ExternalLink, Flag, Lightbulb, ListChecks, MessageSquare, Route, Search } from "lucide-react"
import type { MouseEvent, ReactNode } from "react"
import { useNavigate } from "react-router-dom"
import swiggyVisual from "../assets/swiggy-bag-editorial.jpg"
import zeptoVisual from "../assets/zepto-basket-editorial.jpg"
import { Reveal } from "../components/Reveal"
import { PORTFOLIO_SCROLL_KEY, teardownPath, teardowns, type PortfolioNavState, type Teardown } from "../data/teardowns"
import { publicPath } from "../lib/publicPath"

const teardownVisuals: Record<string, { src: string; alt: string }> = {
  "swiggy-instamart": {
    src: swiggyVisual,
    alt: "An orange insulated food-delivery bag on a wooden table.",
  },
  "zepto-support": {
    src: zeptoVisual,
    alt: "A purple grocery basket holding lettuce, tomatoes, a lemon and a bottle of milk.",
  },
}

const teardownTitles: Record<string, string> = {
  "swiggy-instamart": "Swiggy – Product Teardown",
  "zepto-support": "Zepto – Product Teardown",
}

const teardownHighlights: Record<string, { icon: LucideIcon; value: string; label: string }[]> = {
  "swiggy-instamart": [
    { icon: Lightbulb, value: "3", label: "hypotheses" },
    { icon: Route, value: "3", label: "directions" },
    { icon: Flag, value: "ETA-first", label: "recommended" },
  ],
  "zepto-support": [
    { icon: MessageSquare, value: "40", label: "customer reviews" },
    { icon: Search, value: "3", label: "findings" },
    { icon: ListChecks, value: "3", label: "recommendations" },
  ],
}

export function ProductTeardowns() {
  return (
    <section id="teardowns" className="bg-white/40" aria-labelledby="teardowns-heading">
      <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8 md:py-20">
        <Reveal id="teardowns-start">
          <div className="study-intro">
            <p className="study-intro-kicker">Product teardowns</p>
            <h2 id="teardowns-heading" className="study-intro-title display">
              Product Teardowns
            </h2>
            <p className="study-intro-lead">
              Analysing real products to uncover opportunities and product thinking.
            </p>
          </div>
        </Reveal>

        <div className="teardown-showcases">
          {teardowns.map((item, index) => (
            <Reveal key={item.slug} delay={index * 90} className="h-full">
              <TeardownCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function TeardownCard({ item }: { item: Teardown }) {
  const visual = teardownVisuals[item.slug]
  const highlights = teardownHighlights[item.slug] ?? []
  const tone = item.tone === "lavender" ? "lavender" : "peach"

  return (
    <article className="study-card">
      <div className="teardown-photo-wrap">
        {visual ? (
          <img
            className="study-card-photo"
            src={visual.src}
            alt={visual.alt}
            width={1280}
            height={720}
            style={{ objectPosition: item.slug === "swiggy-instamart" ? "center 92%" : "center 62%" }}
          />
        ) : null}
        {item.slug === "swiggy-instamart" ? (
          <p className="teardown-approval">
            <Award size={18} strokeWidth={1.75} aria-hidden="true" />
            <span>
              <strong>Approved by</strong>
              Director &amp; Head of Product at Swiggy
            </span>
          </p>
        ) : null}
      </div>
      <div className="study-card-body">
        <p className={`study-card-category study-card-category--${tone}`}>Product Teardown</p>
        <h3 className="study-card-title">{teardownTitles[item.slug] ?? item.title}</h3>
        <p className="study-card-desc">{item.summary}</p>
        <ul className="study-card-highlights">
          {highlights.map((highlight) => {
            const Icon = highlight.icon
            return (
              <li key={highlight.label}>
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                <strong>{highlight.value}</strong>
                <span>{highlight.label}</span>
              </li>
            )
          })}
        </ul>
        <div className="study-card-actions">
          <TeardownLink to={teardownPath(item.slug)} className="study-card-cta">
            View Teardown
            <ArrowRight size={16} aria-hidden="true" />
          </TeardownLink>
          {item.href ? (
            <TeardownLink to={item.href} external className="study-card-notion">
              Read detailed teardown
              <ExternalLink size={13} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </TeardownLink>
          ) : null}
        </div>
      </div>
    </article>
  )
}

function TeardownLink({
  to,
  external = false,
  className,
  children,
}: {
  to: string
  external?: boolean
  className?: string
  children: ReactNode
}) {
  const navigate = useNavigate()

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (external) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    const portfolioScroll = window.scrollY
    sessionStorage.setItem(PORTFOLIO_SCROLL_KEY, String(portfolioScroll))
    const state: PortfolioNavState = { fromPortfolio: true, portfolioScroll }
    navigate(to, { state })
  }

  if (external) {
    return (
      <a href={to} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }

  return (
    <a href={publicPath(to)} className={className} onClick={onClick}>
      {children}
    </a>
  )
}
