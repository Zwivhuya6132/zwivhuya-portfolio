import { useState } from 'react'
import { Container, Icon, PageHero, Reveal, Seo } from '../components'
import { faqs, profile, socialLinks } from '../data'

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Seo title="Contact" description="Contact Zwivhuya Davhana about software development, test engineering, quality assurance, or project opportunities." />
      <PageHero eyebrow="Contact" title="Good conversations can start great work." description="Whether you’re hiring, building a product, or solving a quality challenge, I’d be glad to hear what you’re working on." />
      <section className="pb-28">
        <Container className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="space-y-4">
            <Reveal className="contact-method"><Icon name="location" /><div><span>Location</span><strong>{profile.location}</strong></div></Reveal>
            <Reveal delay={60} className="contact-method"><Icon name="mail" /><div><span>Email</span><strong>Available on request</strong></div></Reveal>
            {socialLinks.map((link, index) => <Reveal key={link.label} delay={(index + 2) * 60}><a className="contact-method" href={link.href} target="_blank" rel="noreferrer"><Icon name={link.icon} /><div><span>{link.label}</span><strong>Connect with me</strong></div><Icon name="external" className="ml-auto size-4" /></a></Reveal>)}
          </div>
          <Reveal delay={80} className="contact-form-card">
            <p className="section-kicker">Send a message</p>
            <h2 className="theme-heading mt-3 text-2xl font-semibold">Tell me what you have in mind.</h2>
            {submitted ? (
              <div className="form-notice" role="status"><strong>Thanks for reaching out.</strong><p>This demo form is ready for an email backend. For now, please send your message through LinkedIn.</p><a href={socialLinks[1].href} target="_blank" rel="noreferrer">Open LinkedIn <Icon name="external" /></a></div>
            ) : (
              <form className="mt-7 grid gap-5" onSubmit={handleSubmit}>
                <label><span>Name</span><input required name="name" autoComplete="name" placeholder="Your name" /></label>
                <label><span>Email</span><input required name="email" type="email" autoComplete="email" placeholder="you@company.com" /></label>
                <label><span>What would you like to discuss?</span><select name="subject" defaultValue=""><option value="" disabled>Select a topic</option><option>Job opportunity</option><option>Development project</option><option>Testing or QA</option><option>Something else</option></select></label>
                <label><span>Message</span><textarea required name="message" rows="5" placeholder="A little context helps me respond thoughtfully." /></label>
                <button className="button-primary justify-self-start" type="submit">Prepare message <Icon name="arrow" /></button>
                <p className="theme-subtle text-xs">No message is sent yet. This interface is prepared for a future form backend.</p>
              </form>
            )}
          </Reveal>
        </Container>
      </section>
      <section className="section-space section-tint">
        <Container>
          <Reveal><p className="section-kicker">FAQ</p><h2 className="theme-heading mt-4 text-4xl font-semibold tracking-[-0.04em]">A few useful answers.</h2></Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">{faqs.map((item, index) => <Reveal key={item.question} delay={index * 50} className="faq-card"><h3>{item.question}</h3><p>{item.answer}</p></Reveal>)}</div>
        </Container>
      </section>
    </>
  )
}

export default ContactPage
