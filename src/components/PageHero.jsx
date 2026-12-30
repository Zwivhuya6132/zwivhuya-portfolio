import Container from './Container'

function PageHero({ title, description, aside }) {
  return (
    <Container as="header" className="page-heading">
      <div>
        <h1>{title}<span className="accent">.</span></h1>
        {description && <p>{description}</p>}
      </div>
      {aside}
    </Container>
  )
}

export default PageHero
