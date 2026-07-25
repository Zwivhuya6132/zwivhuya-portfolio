import { Container, CtaBanner, Icon, PageHero, Reveal, SectionHeading, Seo } from '../components'
import { certifications, education, skillGroups } from '../data'

function CertificationsPage() {
  return (
    <>
      <Seo title="Certifications" description="Explore Zwivhuya Davhana’s certifications, education, and technical skills." />
      <PageHero eyebrow="Education & credentials" title="Learning that strengthens the work." description="Formal study, industry certifications, and continuous practice across testing, development, cloud fundamentals, and business." aside={<a className="button-primary" href="Zwivhuya-Davhana-CV.txt" download>Download CV <Icon name="download" /></a>} />
      <section className="section-space">
        <Container className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr]">
          <Reveal><SectionHeading eyebrow="Education" title="Business context meets technical craft." /></Reveal>
          <div className="space-y-4">{education.map((item, index) => <Reveal key={item.qualification} delay={index * 60} className="education-card"><span>{String(index + 1).padStart(2, '0')}</span><div><p className="accent-text text-sm font-medium">{item.institution}</p><h2 className="theme-heading mt-2 text-xl font-semibold">{item.qualification}</h2><p className="theme-subtle mt-3 text-sm">{item.period}</p></div></Reveal>)}</div>
        </Container>
      </section>
      <section className="section-space section-tint">
        <Container>
          <Reveal><SectionHeading eyebrow="Credentials" title="Selected certifications." description="Credential dates and details are centralized in the portfolio data file so they remain easy to keep current." /></Reveal>
          <div className="credential-timeline mt-12">{certifications.map((item, index) => <Reveal key={item.title} delay={index * 60} className="credential-line"><div className="credential-check">✓</div><div><p className="section-kicker">{item.date}</p><h2 className="theme-heading mt-2 text-xl font-semibold">{item.title}</h2><p className="theme-muted mt-2">{item.issuer}</p></div><span className="credential-number">0{index + 1}</span></Reveal>)}</div>
        </Container>
      </section>
      <section className="section-space">
        <Container>
          <Reveal><SectionHeading eyebrow="Skills matrix" title="Capabilities developed through study and practice." /></Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">{skillGroups.map((group) => <Reveal key={group.title} className="card p-7"><h3 className="theme-heading text-lg font-semibold">{group.title}</h3><div className="mt-5 flex flex-wrap gap-2">{group.skills.map((skill) => <span className="pill" key={skill}>{skill}</span>)}</div></Reveal>)}</div>
        </Container>
      </section>
      <CtaBanner />
    </>
  )
}

export default CertificationsPage
