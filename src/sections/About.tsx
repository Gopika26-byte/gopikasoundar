import { Reveal } from "../components/Reveal"
import { about } from "../data/site"
import bitsomLogo from "../assets/bitsom-lockup.png"

function LaptopMark() {
  return (
    <svg viewBox="0 0 112 86" role="img" aria-label="Laptop showing code">
      <rect x="22" y="6" width="68" height="48" rx="6" fill="#F6C7B6" />
      <rect x="28" y="12" width="56" height="36" rx="3" fill="#FFF9F6" />
      <path d="M44 24l-7 7 7 7" fill="none" stroke="#E98C76" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M68 24l7 7-7 7" fill="none" stroke="#E98C76" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 22l-6 18" fill="none" stroke="#E98C76" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M8 58h96l-8 14H16z" fill="#E98C76" />
      <path d="M46 62h20" stroke="#FFF6F2" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
    </svg>
  )
}

function BulbMark() {
  return (
    <svg viewBox="0 0 88 96" role="img" aria-label="Lightbulb">
      <path d="M44 6v8M16 26l6 5M72 26l-6 5M10 48h8M70 48h8" stroke="#E7C56A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M44 16a22 22 0 0 1 12 40.2V64H32v-7.8A22 22 0 0 1 44 16z" fill="#F8E3A4" stroke="#E2B85A" strokeWidth="1.6" />
      <path d="M36 68h16M38 73h12M40 78h8" stroke="#E2B85A" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  )
}

function BooksMark() {
  return (
    <svg viewBox="0 0 96 80" role="img" aria-label="Stack of books">
      <rect x="12" y="52" width="72" height="16" rx="3.5" fill="#CDB6E4" />
      <rect x="16" y="34" width="66" height="16" rx="3.5" fill="#B995CE" />
      <rect x="14" y="16" width="68" height="16" rx="3.5" fill="#E4D4F2" />
      <path d="M22 21h30M22 25h18" stroke="#FFF9F6" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

const marks = {
  peach: LaptopMark,
  cream: BulbMark,
  lavender: BooksMark,
}

export function About() {
  return (
    <>
      <section id="about" className="journey-about" aria-labelledby="about-heading">
        <div className="journey-about-inner mx-auto max-w-[1120px] px-5 sm:px-8">
          <Reveal>
            <div className="journey-kicker-row">
              <p className="journey-about-kicker">{about.kicker}</p>
              <span className="journey-kicker-line" aria-hidden="true" />
            </div>
            <h2 id="about-heading" className="display journey-heading">
              {about.headingBefore}{" "}
              <span className="journey-heading-line">{about.headingAfter}</span>
            </h2>
          </Reveal>

          <div className="journey-stage">
            <div className="journey-milestones">
              {about.milestones.map((milestone, index) => {
                const Mark = marks[milestone.tone]
                return (
                  <Reveal key={milestone.step} className="journey-reveal" delay={index * 90}>
                    <article className={`journey-milestone journey-milestone--${milestone.tone}`}>
                      <div className="journey-copy">
                        <div className="journey-label">
                          <span className="journey-index">{milestone.step}</span>
                          <p>{milestone.eyebrow}</p>
                        </div>
                        <h3 className="display">{milestone.title}</h3>
                        <p className="journey-body">{milestone.body}</p>
                      </div>
                      <div className={`journey-mark journey-mark--${milestone.tone}`}>
                        <Mark />
                      </div>
                      {milestone.tone === "lavender" ? (
                        <div className="journey-credential">
                          <img
                            src={bitsomLogo}
                            alt="BITSOM, BITS School of Management"
                            width={610}
                            height={942}
                          />
                          <span className="journey-credential-rule" aria-hidden="true" />
                          <p className="journey-credential-program">
                            {about.qualification.map((line) => (
                              <span key={line}>{line}</span>
                            ))}
                          </p>
                        </div>
                      ) : null}
                    </article>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
