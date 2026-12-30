import { Container, CtaBanner, DownloadCV, PageHero, Seo, Timeline } from '../components'
import Skills from '../components/Skills'
import { experience } from '../data'

function ExperiencePage() {
  return (
    <>
      <Seo title="Experience" description="My work in gaming compliance, manual and automated testing, and full-stack development." />
      <PageHero title="Experience" aside={<DownloadCV />} />
      <Container as="section" aria-label="Work and training" className="section-bottom">
        <Timeline items={experience} detailed />
      </Container>
      <Skills />
      <CtaBanner />
    </>
  )
}

export default ExperiencePage
