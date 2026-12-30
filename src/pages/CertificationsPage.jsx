import { Container, CtaBanner, DownloadCV, Icon, PageHero, SectionHeading, Seo } from '../components'
import { certifications, education } from '../data'

function CertificationsPage() {
  return (
    <>
      <Seo title="Certifications" description="My qualifications in testing, Microsoft Azure, systems development and business management." />
      <PageHero title="Certifications" aside={<DownloadCV />} />
      <Container as="section" className="credentials section-bottom" aria-label="Professional qualifications">
        {certifications.map(item => (
          <article key={item.title}>
            <Icon name="award" className="size-7" />
            <div><h2>{item.title}</h2><p>{item.issuer}</p></div>
            {item.date && <span className="eyebrow">{item.date}</span>}
          </article>
        ))}
      </Container>
      <Container as="section" className="credentials block-section">
        <SectionHeading title="Education" />
        {education.map(item => (
          <article key={item.qualification}>
            <div><h3>{item.qualification}</h3><p>{item.institution}</p></div>
            <span className="eyebrow">{item.period}</span>
          </article>
        ))}
      </Container>
      <CtaBanner />
    </>
  )
}

export default CertificationsPage
