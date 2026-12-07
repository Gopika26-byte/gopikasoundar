import { Reveal } from "../components/Reveal"
import { CaseStudyShowcase } from "../components/CaseStudyShowcase"
import { CatchMyVibeCard } from "../components/CatchMyVibeCard"
import { MyntraLoopCard } from "../components/MyntraLoopCard"
import { TrustedCircleCard } from "../components/TrustedCircleCard"
import { ViewProjectCursor } from "../components/ViewProjectCursor"
import { caseStudies } from "../data/site"

const caseStudyVisuals: Record<string, string> = {}

export function Work() {
  return (
    <section id="work" className="bg-white/40">
      <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8 md:py-20">
        <Reveal>
          <div className="study-intro">
            <p className="study-intro-kicker">Featured work</p>
            <h2 className="study-intro-title display">Product case studies</h2>
            <p className="study-intro-lead">
              Real problems, user insights, product decisions and measurable impact.
            </p>
          </div>
        </Reveal>

        <div id="work-start" className="work-showcases">
          {caseStudies.map((study, index) => (
            <Reveal key={study.slug} delay={index * 90}>
              {study.slug === "myntra-loop" ? (
                <MyntraLoopCard />
              ) : study.slug === "creator-ecosystem" ? (
                <CatchMyVibeCard />
              ) : study.slug === "team-collaboration" ? (
                <TrustedCircleCard />
              ) : (
                <CaseStudyShowcase
                  category={study.category}
                  status={study.status ?? "Independent exercise"}
                  title={study.title}
                  description={study.summary}
                  tags={study.tags}
                  tone={study.tone}
                  slug={study.slug}
                  href={`/work/${study.slug}`}
                  visualSrc={caseStudyVisuals[study.slug]}
                />
              )}
            </Reveal>
          ))}
        </div>
        <ViewProjectCursor target=".case-showcase" />
      </div>
    </section>
  )
}
