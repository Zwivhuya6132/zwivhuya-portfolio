import { useEffect, useState } from 'react'
import { Container, CtaBanner, DownloadCV, Icon, ProjectCard, SectionHeading, Seo, Socials, Timeline } from '../components'
import Portrait from '../components/Portrait'
import { experience, profile, projects } from '../data'
import { Link } from '../lib/router'

const localTime = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Johannesburg',
})

function LocationBar() {
  const [time, setTime] = useState(() => localTime.format(new Date()))
  useEffect(() => {
    const clock = setInterval(() => setTime(localTime.format(new Date())), 10000)
    return () => clearInterval(clock)
  }, [])

  return (
    <Container className="location-bar">
      <div className="location">
        <span><Icon name="location" className="size-[18px]" />{profile.location}</span>
        <span><Icon name="clock" className="size-[17px]" />{time} SAST</span>
      </div>
      <Socials />
    </Container>
  )
}

function HomePage() {
  return (
    <>
      <Seo />
      <Container as="section" className="hero" aria-label="Introduction">
        <div className="hero-copy">
          <p className="eyebrow availability">{profile.availability}</p>
          <h1>Zwivhuya<br />Davhana<span className="accent">.</span></h1>
          <p className="role">Software Developer <span>&amp;</span> Test Engineer</p>
          <p className="summary">{profile.introduction}</p>
          <div className="actions">
            <Link className="btn btn-accent" to="/projects">View projects <Icon name="arrow" /></Link>
            <DownloadCV />
          </div>
        </div>
        <Portrait />
      </Container>
      <LocationBar />
      <Container as="section" className="block-section">
        <SectionHeading title="Selected work" link="/projects" action="All projects" />
        <div className="project-grid">
          {projects.filter(project => project.featured).map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </Container>
      <Container as="section" className="block-section ruled">
        <SectionHeading title="Experience" link="/experience" action="Full experience" />
        <Timeline items={experience.slice(0, 2)} />
      </Container>
      <CtaBanner />
    </>
  )
}

export default HomePage
