import { motion as Motion, useReducedMotion } from 'framer-motion'
import './Journey.css'

const stats = [
  ['8.87', 'CGPA'],
  ['2028', 'Graduating class'],
  ['Top 30', 'Hackcelerate'],
]

export default function About() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="about" className="journey about" aria-labelledby="about-title">
      <h2 id="about-title">About <span>Me</span></h2>
      <p>I’m a Computer Science and Engineering student at Easwari Engineering College in Chennai. I enjoy building full-stack applications and figuring out how to connect systems through APIs.</p>
      <p>Two remote internships, hackathons and projects like MineLoop taught me how to turn ideas into working applications with people from different backgrounds.</p>
      <p>As Competitions Head, I encourage students to try hackathons and help them when they get stuck. Practising with the Speak with Ikigai community helped me overcome my fear of speaking on stage.</p>
      <p>I’m looking for full-stack and API integration roles where I can build software with experienced engineers.</p>
      <div className="stats">
        {stats.map(([value, label], index) => (
          <Motion.div key={label} initial={false}
            whileInView={reduceMotion ? undefined : { y: [6, 0] }}
            viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.08 }}>
            <strong>{value}</strong>{label}
          </Motion.div>
        ))}
      </div>
    </section>
  )
}
