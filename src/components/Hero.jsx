import { email, github, linkedin } from '../profile'
import { useRef, useState } from 'react'
import { FiGithub, FiLinkedin, FiArrowRight, FiMail, FiRefreshCw } from 'react-icons/fi'
import portrait from '../../profile.jpg'
import './Identity.css'

function CircuitTree() {
  return <svg viewBox="0 0 240 234" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    {[-1,1].map(side => <g key={side} transform={`translate(120 0) scale(${side} 1)`}>
      {Array.from({length:10},(_,i)=>{
        const x=5+i*3, tip=16+i*9, y=10+i*10+(i%3)*13
        return <g key={i}>
          <path d={`M${x+25} 232 H${x} V${y+36+tip-x} L${tip} ${y+36} V${y}`}/>
          <circle cx={tip} cy={y} r="3"/>
          <path d={`M${tip} ${y+24} l6 -6 v-9`}/>
        </g>
      })}
    </g>)}
    <path d="M120 232V15"/><circle cx="120" cy="12" r="4"/>
  </svg>
}

function Identity() {
  const [back,flip] = useState(false)
  const drag = useRef({})
  function release(event) {
    drag.current.x = null
    event.currentTarget.style.removeProperty('--swing')
  }
  return <button type="button" className="identity" aria-pressed={back}
    onPointerDown={event=>{
      drag.current={x:event.clientX,moved:false}
      event.currentTarget.setPointerCapture(event.pointerId)
    }}
    onPointerMove={event=>{
      if(drag.current.x == null || (document.documentElement.classList.contains('reduce-effects') || matchMedia('(prefers-reduced-motion: reduce)').matches)) return
      const dx=event.clientX-drag.current.x
      if(Math.abs(dx)>5) drag.current.moved=true
      event.currentTarget.style.setProperty('--swing',Math.max(-12,Math.min(12,-dx/9))+'deg')
    }}
    onPointerUp={release} onPointerCancel={release}
    onClick={event=>{ if(!event.detail || !drag.current.moved) flip(!back) }}>
    <span className={'credential '+(back?'turned':'')}>
      <span className="pass face" aria-hidden={back}>
        <span className="plate">Developer identification</span>
        <span className="serial">VR &nbsp; / &nbsp; CSE &nbsp; / &nbsp; 2024 – 2028</span>
        <svg viewBox="0 0 180 58" className="monogram" aria-label="VR">
          <path fill="currentColor" fillRule="evenodd" d="M1 2H32L58 48 83 2H96L65 56H32ZM103 2H151Q177 2 177 21Q177 35 159 39L179 56H145L121 32H141Q152 32 152 21Q152 11 141 11H111L86 56H73Z"/>
        </svg>
        <span className="portrait"><img draggable={false} fetchPriority="high" src={portrait} alt="Vigneshwaran R"/></span>
        <strong>Vigneshwaran R</strong>
        <span className="plate">Full Stack Developer</span>
      </span>
      <span className="pass reverse" aria-hidden={!back}>
        <span className="plate">Chennai · India</span>
        <CircuitTree/>
        <strong>Salesforce Certified<br/>MuleSoft Developer</strong>
        <span>Easwari Engineering College</span>
        <span>B.E. Computer Science &amp; Engineering</span>
      </span>
    </span>
    <span className="flip"><FiRefreshCw/> Flip ID card</span>
  </button>
}

export default function Hero(){
  const jump = id => document.getElementById(id)?.scrollIntoView({behavior:(document.documentElement.classList.contains('reduce-effects') || matchMedia('(prefers-reduced-motion: reduce)').matches)?'instant':'smooth'})
  return <section id="home" tabIndex={-1} className="landing">
    <div>
      <span className="availability">● &nbsp; Available for Opportunities</span>
      <h1>Vigneshwaran R</h1>
      <h2>Full Stack Developer</h2>
      <p>I’m a Computer Science student and Salesforce Certified MuleSoft Developer. I build full-stack applications and connect systems through APIs, from fitness dashboards to a water recovery prototype.</p>
      <dl className="hero-facts">
        <div><dt>Remote internships</dt><dd>2</dd></div>
        <div><dt>Featured projects</dt><dd>7</dd></div>
        <div><dt>Salesforce certification</dt><dd>1</dd></div>
      </dl>
      <div className="hero-actions">
        <button onClick={()=>jump('projects')}>View My Work <FiArrowRight/></button>
        <button onClick={()=>jump('contact')}><FiMail/> Get In Touch</button>
      </div>
      <div className="hero-social">
        <a href={github}><FiGithub/> GitHub</a>
        <a href={linkedin}><FiLinkedin/> LinkedIn</a>
        <a href={'mailto:'+email}><FiMail/> Email</a>
      </div>
    </div>
    <Identity/>
  </section>
}
