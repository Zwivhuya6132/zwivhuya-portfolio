import { skillGroups } from '../data'
import Container from './Container'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <Container as="section" className="block-section ruled">
      <SectionHeading title="Skills & tools" />
      <div className="skills">{skillGroups.map(group => (
        <div key={group.title}>
          <h3>{group.title}</h3>
          <div className="tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
        </div>
      ))}</div>
    </Container>
  )
}
