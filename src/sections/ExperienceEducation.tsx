import { ChevronDown } from "lucide-react"
import { useState } from "react"
import { Reveal } from "../components/Reveal"
import annaLogo from "../assets/anna-university.png"
import bitsomLogo from "../assets/bitsom.jpg"
import cognizantOffice from "../assets/cognizant-office.jpg"
import masaiLogo from "../assets/masai.png"
import srmLogo from "../assets/srm-ramapuram.png"

const academicCards = [
  {
    id: "bitsom",
    tone: "peach",
    title: "Product Management with Generative & Agentic AI",
    dates: "Jan 2026 – Nov 2026",
    status: "Completed",
    copy: "A hands-on, industry-focused program on product management with GenAI and Agentic AI.",
  },
  {
    id: "anna",
    tone: "lavender",
    title: "Master of Computer Science (PG)",
    dates: "2022 – 2024",
    copy: "Deepened my technical expertise and problem-solving skills with a focus on real-world applications.",
  },
  {
    id: "srm",
    tone: "peach",
    title: "Bachelor's Degree (UG)",
    dates: "2018 – 2021",
    copy: "Built a strong foundation in computer science and core technology concepts.",
  },
] as const

function AcademicCards() {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <div className="edu-grid">
      {academicCards.map((card) => {
        const open = openId === card.id
        const panelId = `education-${card.id}`
        return (
          <article key={card.id} className={`edu-card edu-card--${card.tone}${open ? " is-open" : ""}`}>
            <h3 className="edu-card-heading">
              <button
                type="button"
                className="edu-card-toggle"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId((current) => (current === card.id ? null : card.id))}
              >
                {card.id === "srm" ? (
                  <span className="edu-logo edu-logo--srm">
                    <img src={srmLogo} alt="SRM Institute of Science and Technology" />
                  </span>
                ) : null}
                {card.id === "anna" ? (
                  <span className="edu-logo">
                    <img src={annaLogo} alt="Anna University" />
                  </span>
                ) : null}
                {card.id === "bitsom" ? (
                  <span className="edu-logo edu-logo--pair">
                    <img src={bitsomLogo} alt="BITSOM, BITS School of Management" />
                    <span className="edu-logo-rule" aria-hidden="true" />
                    <img src={masaiLogo} alt="MASAI School" />
                  </span>
                ) : null}
                <span className="edu-title">{card.title}</span>
                <span className="edu-foot">
                  <span className="edu-date">
                    <CalendarIcon />
                    {card.dates}
                  </span>
                  {"status" in card ? (
                    <span className="edu-done">
                      <span aria-hidden="true">✓</span>
                      {card.status}
                    </span>
                  ) : null}
                </span>
                <span className="edu-arrow" aria-hidden="true">
                  <ChevronDown size={15} strokeWidth={1.75} />
                </span>
                <span id={panelId} className="edu-detail" role="region" aria-hidden={!open}>
                  <span className="edu-detail-inner">{card.copy}</span>
                </span>
              </button>
            </h3>
          </article>
        )
      })}
    </div>
  )
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2 6.5h12M5 2v2.5M11 2v2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function ExperienceEducationSection() {
  const [contributionsOpen, setContributionsOpen] = useState(false)

  return (
    <section id="experience" className="foundation" aria-labelledby="experience-heading">
      <div className="foundation-inner mx-auto max-w-[1120px] px-5 sm:px-8">
        <Reveal id="experience-start">
          <div className="foundation-block experience-feature">
            <p className="study-intro-kicker">Experience</p>
            <h2 id="experience-heading" className="display study-intro-title">
              What I do currently
            </h2>
            <p className="study-intro-lead">
              Working at the intersection of enterprise technology, problem-solving and product improvement.
            </p>
            <figure className="experience-cover">
              <img
                src={cognizantOffice}
                alt="Cognizant delivery centre in Chennai"
              />
              <figcaption>
                Photograph by Cognizant,{" "}
                <a href="https://creativecommons.org/licenses/by-sa/2.0/" rel="license">
                  CC BY-SA 2.0
                </a>
              </figcaption>
            </figure>
            <div className="experience-role">
              <h3 className="display experience-company">Cognizant</h3>
              <div className="experience-role-copy">
                <p className="experience-role-title">App Ops Engineer – SEG</p>
                <p className="experience-role-designation">Senior Systems Engineer | Track Lead</p>
                <p className="experience-role-area">Enterprise Applications</p>
                <p className="experience-role-project">
                  <span>Project:</span> Bayer Crop Science{" "}
                  <span className="experience-role-context">
                    (A business of Bayer – Global Life Sciences Enterprise)
                  </span>
                </p>
              </div>
              <p className="experience-role-dates">2021 – Present</p>
            </div>
            <hr className="experience-rule" />
            <h3 className="display experience-contributions-heading">Key Contributions</h3>
            <button
              type="button"
              className="experience-contributions-toggle"
              aria-expanded={contributionsOpen}
              aria-controls="experience-contributions"
              onClick={() => setContributionsOpen((open) => !open)}
            >
              {contributionsOpen ? "Hide Key Contributions" : "View Key Contributions"}
              <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <div
              id="experience-contributions"
              className={`experience-contributions-panel${contributionsOpen ? " is-open" : ""}`}
              aria-hidden={!contributionsOpen}
            >
              <div className="experience-contributions-panel-inner">
                <ul className="experience-contributions">
              <li>
                Analysed recurring incidents across <strong>100+ Crop Science applications</strong> to identify
                root causes and user pain points; collaborated with Product Specialists and development teams to
                implement automated prompts, notifications and guided instructions,{" "}
                <strong>reducing repeat incidents by 40%</strong>.
              </li>
              <li>
                Led a <strong>12-member team</strong> in managing and prioritising business-critical incidents.
                Contributed to the <strong>Ask Velocity AI initiative</strong> (a digital platform within Bayer Crop
                Science), helping users retrieve prompt-based answers from regularly maintained SOPs to improve
                information accessibility and incident resolution.
              </li>
              <li>
                Facilitated monthly deep-dive discussions with Product Specialists and led P1/P2 bridge calls with
                customers and engineering teams. Drove the Left Shift initiative by reviewing <strong>600+ eligible incidents</strong>,
                improving SOPs and securing stakeholder approvals,{" "}
                <strong>increasing L2-resolved incidents by 30% year over year</strong>. Maintained{" "}
                <strong>100% team SLA compliance for three consecutive years</strong>.
              </li>
              <li>
                Identified UX friction in an application workflow and proposed contextual tooltips to the Product
                Specialist team. Secured stakeholder approval and collaborated with the development team to
                implement the enhancement, improving in-app guidance and user experience.
              </li>
                </ul>
              </div>
            </div>
            <hr className="experience-rule" />
            <dl className="experience-metrics">
              <div>
                <dt className="display">100+</dt>
                <dd>Applications supported</dd>
              </div>
              <div>
                <dt className="display">40%</dt>
                <dd>Fewer repeat incidents</dd>
              </div>
              <div>
                <dt className="display">30%</dt>
                <dd>Increase in L2 resolutions YoY</dd>
              </div>
              <div>
                <dt className="display">100%</dt>
                <dd>Team SLA compliance (3 consecutive years)</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <div className="foundation-block foundation-block--education" id="education">
          <div className="foundation-kicker">
            <p>Education</p>
            <span />
          </div>
          <h2 className="display foundation-heading">My Academic Foundation</h2>
          <AcademicCards />
        </div>
      </div>
    </section>
  )
}
