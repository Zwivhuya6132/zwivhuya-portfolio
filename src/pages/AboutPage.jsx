import { Container, PageHero, Reveal, Seo } from '../components'
import { aboutPage, profile } from '../data'

function HighlightedParagraph({ children }) {
  const pattern = new RegExp(`(${aboutPage.highlights.join('|')})`, 'g')

  return children.split(pattern).map((part, index) => (
    aboutPage.highlights.includes(part)
      ? <strong key={`${part}-${index}`}>{part}</strong>
      : part
  ))
}

function AboutPage() {
  return (
    <>
      <Seo
        title="About"
        description="Learn about Zwivhuya Davhana, a Software Developer and Test Engineer based in Johannesburg, South Africa."
      />
      <PageHero
        eyebrow={aboutPage.label}
        title={aboutPage.heading}
        description={aboutPage.introduction}
      />

      <article className="section-space">
        <Container className="grid items-start gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28">
            <div className="about-photo">
              <img
                src={`${import.meta.env.BASE_URL}${profile.image}`}
                alt="Full-length professional portrait of Zwivhuya Davhana"
                width="1086"
                height="1450"
                loading="lazy"
              />
            </div>
            <div className="about-identity">
              <strong>{profile.name}</strong>
              <span>{profile.title}</span>
              <small>{profile.location}</small>
            </div>
          </Reveal>

          <div className="about-copy">
            {aboutPage.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={Math.min(index * 50, 200)}>
                <p><HighlightedParagraph>{paragraph}</HighlightedParagraph></p>
              </Reveal>
            ))}

            <Reveal className="mt-10">
              <p className="section-kicker">Technology summary</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {aboutPage.technologies.map((technology) => (
                  <span className="pill" key={technology}>{technology}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </article>

      <section className="section-space section-tint" aria-labelledby="beliefs-title">
        <Container>
          <Reveal>
            <p className="section-kicker">Principles</p>
            <h2 id="beliefs-title" className="theme-heading mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">What I Believe</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {aboutPage.beliefs.map((belief, index) => (
              <Reveal key={belief} delay={index * 70} className="belief-card">
                <span>0{index + 1}</span>
                <h3>{belief}</h3>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

export default AboutPage
