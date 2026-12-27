import MuleSoft from './MuleSoft'
import { SiLeetcode, SiHackerrank } from 'react-icons/si'
import { useEffect, useRef } from 'react'
import { mineVideo } from './mineLoop'
import { FiGithub, FiAward } from 'react-icons/fi'
import './Journey.css'

const milestones = [
  ['Anna University', 'We visited the Department of Mining Engineering and spoke with lab staff about the problem behind MineLoop. M-sand washing leaves settling pits full of sludge. How much water could we recover for reuse?', 'anna.png', 'Our five team members at the Department of Mining Engineering'],
  ['CSIR-CSIO, Chennai', 'We also visited the Central Scientific Instruments Organisation in Taramani. For our prototype, we needed a way to measure water clarity and use that reading to control the flow.', 'visit.webp', 'Team members outside CSIR-CSIO'],
  ['Building the prototype', 'We connected a pump, a level sensor and a controller. The pump had to stop before the tank overflowed, and the controller had to direct water to one of three jars.', 'assembly.webp', 'Wiring the controller at the workbench'],
  ['Testing in the lab', 'At Easwari Engineering College, we measured turbidity with a lab instrument and entered each reading into the dashboard. The controller routed all three grades correctly, sent Grade C water back for filtration and stopped the pump at the level line.', 'bench.webp', 'Laptop and measuring equipment on the test bench']
]

const stages = [
  ['Idea submission', 'Complete'],
  ['Round 2', 'Qualified'],
  ['Prototype', 'Submitted'],
  ['Stage 4', 'Awaiting results'],
  ['Finale', 'Pending']
]

function MineLoopStory(){
  const story = useRef(null)
  useEffect(()=>{
    function reveal(){
      if(location.hash !== '#mineloop') return
      story.current.open = true
      story.current.scrollIntoView({block:'start'})
    }
    reveal()
    window.addEventListener('hashchange', reveal)
    return ()=>window.removeEventListener('hashchange', reveal)
  },[])
  return <article className="featured-award">
    <div className="award-cover">
      <img loading="lazy" width="672" height="457" src="/assets/mineloop-lab.webp" alt="MineLoop team working in the environmental lab at Easwari Engineering College"/>
      <div>
        <strong>Vishwakarma Awards · Sustainable Mining</strong>
        <h3>MineLoop</h3>
        <p>Our team submitted a working water recovery prototype for Stage 3. We’re awaiting Stage 4 results.</p>
        <a href={mineVideo} target="_blank" rel="noreferrer">Watch the prototype on Google Drive ↗</a>
      </div>
    </div>
    <ol className="award-progress" aria-label="Vishwakarma Awards progress">
      {stages.map(([title,status],i)=>
        <li key={title} aria-current={i===3?'step':undefined}>
          <span aria-hidden="true">{i+1}</span>
          <div><b>{title}</b><small>{status}</small></div>
        </li>)}
    </ol>
    <details id="mineloop" ref={story} onToggle={event=>{
      if(!event.currentTarget.open && location.hash==='#mineloop')
        history.replaceState(null,'','#achievements')
    }}>
      <summary>From field visits to a working prototype</summary>
      <p>I worked with Sushanth, Susindran, Venkateswaran and Lakshita on MineLoop.</p>
      <ol>{milestones.map(([title,copy,file,alt],i)=>
        <li key={file}>
          <img loading="lazy" width={file==='visit.webp'?16:file==='anna.png'?343:4} height={file==='visit.webp'?9:file==='anna.png'?262:3} src={'/assets/mineloop-'+file} alt={alt}/>
          <div><strong>0{i+1}</strong><h4>{title}</h4><p>{copy}</p></div>
        </li>
      )}</ol>
      <a href={mineVideo} target="_blank" rel="noreferrer">See the test run on Google Drive ↗</a>
    </details>
  </article>
}

const roles = [
  ['Aug 2026 – Present','Competitions Head','Association of Computer Engineers · CSE Department',
    'I encourage students to take part in hackathons and help them work through challenges when they get stuck. I also organized Innovesta, the project expo at our department’s Kratos ’26 symposium.',
    {src:'/assets/innovesta-kratos-26.jpeg', alt:'Five people posing together at the Innovesta project expo', caption:'Innovesta Project Expo · Kratos ’26'}],
  ['Dec 2025','Full Stack Developer Intern','1M1B · Remote','I built GreenLedger with React, Node.js and PostgreSQL. I updated the service that creates ledger blocks so each batch could be traced within its category.'],
  ['Aug 2025','Full Stack Developer Intern','Zidio Development · Remote','I connected Excel dashboards to REST APIs with role-based access.']
]

const schools = [
  ['2024 – 2028','B.E. Computer Science and Engineering','Easwari Engineering College · Chennai','CGPA 8.87 · Expected graduation in 2028'],
  ['2022 – 2024','Secondary and higher secondary school','Dr. Vimala Convent Matriculation Higher Secondary School · Chennai','Class XII · 87% (2024)  /  Class X · 88% (2022)']
]

function Timeline({items}){
  return <ol className="journey-list">{items.map(([date,title,place,detail,photo])=>
    <li key={date}>
      <span>{date}</span>
      <article className={photo ? 'event-role' : undefined}>
        <div><h3>{title}</h3><strong>{place}</strong><p>{detail}</p></div>
        {photo && <figure>
          <img loading="lazy" width="1600" height="902" src={photo.src} alt={photo.alt}/>
          <figcaption>{photo.caption}</figcaption>
        </figure>}
      </article>
    </li>
  )}</ol>
}

export default function Experience({stats}){
  return <>
    <section className="journey" id="experience">
      <h2>Experience &amp; leadership</h2>
      <Timeline items={roles}/>
    </section>
    <section className="journey" id="achievements">
      <h2>Achievements</h2>
      <MineLoopStory/>
      <article id="mind-spark" className="featured-award">
        <div className="award-cover">
          <a href="/assets/mindspark-award.jpg" target="_blank" rel="noreferrer">
            <img loading="lazy" width="1600" height="906" src="/assets/mindspark-award.jpg" alt="I-TRACK team receiving the Mind Spark award"/>
          </a>
          <div>
            <strong>First place · Intra-college hackathon</strong>
            <h3>Mind Spark 2026</h3>
            <p>Our team won with I-TRACK, a project management platform that uses explainable AI.</p>
            <a href="https://github.com/Vigneshwaran2502/JIIRA-alternative" target="_blank" rel="noreferrer">View I-TRACK on GitHub ↗</a>
          </div>
        </div>
        <details>
          <summary>See the project demonstration photo</summary>
          <a href="/assets/mindspark-demo.jpg" target="_blank" rel="noreferrer">
            <img loading="lazy" width="1600" height="900" src="/assets/mindspark-demo.jpg" alt="Team demonstrating I-TRACK on a laptop"/>
          </a>
        </details>
      </article>
      <article id="hackcelerate" className="featured-award">
        <div className="award-cover">
          <a href="/assets/hackcelerate-pitch.jpg" target="_blank" rel="noreferrer">
            <img loading="lazy" width="1600" height="1066" src="/assets/hackcelerate-pitch.jpg" alt="Our team presenting EcoSense at Hackcelerate"/>
          </a>
          <div>
            <strong>Top 30 of 4,000+ registrations</strong>
            <h3>Hackcelerate 2026</h3>
            <p>In 24 hours, our team built EcoSense, an energy monitor that tracks power use and detects overloads.</p>
            <a href="https://www.linkedin.com/posts/vigneshwaran7002_hackathon-24hourhackathon-iot-activity-7424508687010091008-0YgU">Hackathon post ↗</a>
          </div>
        </div>
        <details>
          <summary>See 4 more hackathon photos</summary>
          <div className="hack-gallery">
            {[
              ['team','Three teammates taking a selfie at Hackcelerate',960,1280],
              ['group','Four EcoSense teammates together at the venue',3088,2316],
              ['ceremony','Guests on stage at the Hackcelerate closing ceremony',1600,1200],
              ['finish','Screen announcing the end of the hackathon',3072,4096]
            ].map(([file,alt,width,height])=>{
              const src = '/assets/hackcelerate-'+file+'.jpg'
              return <a key={file} href={src} target="_blank" rel="noreferrer">
                <img loading="lazy" width={width} height={height} src={src} alt={alt}/>
              </a>
            })}
          </div>
        </details>
      </article>
      <div className="honors">
        <article><FiAward/><strong>Top Performer · Batch 6</strong><h3>1M1B Green Internship</h3><p>I earned this recognition for GreenLedger, where I added batch IDs so teams could trace carbon records by category.</p></article>
      </div>
    </section>
    <section className="journey" id="certifications">
      <h2>Certifications &amp; courses</h2>
      <MuleSoft/>
      <article id="ccna" className="featured-award">
        <div className="award-cover">
          <a href="/assets/ccna-itn.pdf" target="_blank" rel="noreferrer">
            <img loading="lazy" width="1584" height="1224" src="/assets/ccna-itn.webp" alt="Open Vigneshwaran R’s Cisco course completion certificate (PDF)"/>
          </a>
          <div>
            <strong>Cisco Networking Academy · Issued October 27, 2026</strong>
            <h3>CCNA: Introduction to Networks</h3>
            <p>Switch and router configuration, IPv4 and IPv6 addressing, and network troubleshooting.</p>
            <p>Certificate of course completion</p>
            <div className="mule-actions">
              <a className="certificate-primary" href="/assets/ccna-itn.pdf" target="_blank" rel="noreferrer">View certificate (PDF) ↗</a>
              <a href="https://www.credly.com/badges/6bec8929-f3e3-4913-b686-549080f0c913" target="_blank" rel="noreferrer">View badge on Credly ↗</a>
            </div>
          </div>
        </div>
      </article>
    </section>
    <section className="journey" id="education">
      <h2>Education</h2>
      <Timeline items={schools}/>
      <p className="coursework"><strong>Relevant coursework</strong> Data structures and algorithms, database management systems, operating systems, computer networks and object-oriented programming.</p>
    </section>
    <section className="journey" id="coding">
      <h2>Coding profiles</h2>
      <div className="profile-cards">
        <article>
          <h3><FiGithub/> GitHub</h3>
          <strong>{stats.repos}</strong> public repositories
          <p>{stats.followers} followers</p>
          <a href="https://github.com/Vigneshwaran2502" target="_blank" rel="noreferrer">View contributions ↗</a>
          <a href="https://github.com/Vigneshwaran2502?tab=repositories" target="_blank" rel="noreferrer">Repositories ↗</a>
        </article>
        <article>
          <h3><SiLeetcode aria-hidden="true"/> LeetCode</h3>
          <p>My practice in algorithms and data structures, with submissions and activity on LeetCode.</p>
          <a href="https://leetcode.com/u/Vigneshwaran2007/" target="_blank" rel="noreferrer">Vigneshwaran2007 ↗</a>
        </article>
        <article>
          <h3><SiHackerrank aria-hidden="true"/> HackerRank</h3>
          <strong>{stats.solved}</strong> challenges solved
          <p>{stats.badges} language badges</p>
          {stats.earned?.map(b=><span className="earned-badge" key={b.name}>{b.name} · {b.stars} ★</span>)}
          <a href="https://www.hackerrank.com/profile/vigneshwaran7001" target="_blank" rel="noreferrer">vigneshwaran7001 ↗</a>
        </article>
      </div>
      <p className="text-center">Profile snapshot · <time dateTime={stats.date}>{stats.date}</time></p>
    </section>
  </>
}
