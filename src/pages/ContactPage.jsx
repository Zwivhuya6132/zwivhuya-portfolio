import { Container, DownloadCV, Icon, Seo } from '../components'
import { faqs, profile, socialLinks } from '../data'

function ContactPage() {
  const linkedIn = socialLinks.find(item => item.icon === 'linkedin')
  const github = socialLinks.find(item => item.icon === 'github')

  return (
    <>
      <Seo title="Contact" description="Get in touch about software development, test engineering and freelance projects." />
      <Container as="section" className="contact">
        <div>
          <p className="eyebrow availability">{profile.availability}</p>
          <h1>Let’s talk<span className="accent">.</span></h1>
          <p className="lead">Hiring for a role or planning a project? Send me a message on LinkedIn.</p>
          <div className="actions">
            <a className="btn btn-accent" href={linkedIn.href} target="_blank" rel="noreferrer">
              Open LinkedIn <Icon name="diagonal" />
            </a>
            <DownloadCV />
          </div>
          <a className="text-link" href={github.href} target="_blank" rel="noreferrer">
            <Icon name="github" /> View my GitHub <Icon name="diagonal" className="size-4" />
          </a>
        </div>
        <div className="faq">
          {faqs.map(item => (
            <details key={item.question}>
              <summary>{item.question} <Icon name="plus" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </>
  )
}

export default ContactPage
