import { Container, CtaBanner, DownloadCV, Icon, Seo } from '../components'
import Skills from '../components/Skills'
import { profile } from '../data'
import { Link } from '../lib/router'

function AboutPage() {
  return (
    <>
      <Seo title="About" description="How I went from studying small business management to building and testing software in Johannesburg." />
      <Container as="article" className="about">
        <div className="about-photo">
          <img src={import.meta.env.BASE_URL + profile.image} alt={profile.name} width="1086" height="1448" />
        </div>
        <div>
          <h1>About me<span className="accent">.</span></h1>
          <p className="lead">I’m Zwivhuya, a software developer and ISTQB-certified tester based in Johannesburg.</p>
          <div className="prose">
            <p>I studied small business management at the University of Johannesburg. These days, I use that background when I build software for people running their own businesses.</p>
            <p>Take The Word Inventory. A shirt can be embroidered before anyone orders it. The first version tied that step to a customer. I changed it so staff can record the work as soon as it happens, then assign the shirt when it sells.</p>
            <p>At Inspired Testing, I worked on browser automation and candidate assessments. At Gaming Laboratories International, I tested online and land-based games against regulatory requirements. Both roles taught me to show exactly how to reproduce a problem and why it matters.</p>
          </div>
          <div className="actions">
            <Link to="/experience" className="btn btn-ink">Experience <Icon name="arrow" /></Link>
            <DownloadCV />
          </div>
        </div>
      </Container>
      <Skills />
      <CtaBanner />
    </>
  )
}

export default AboutPage
