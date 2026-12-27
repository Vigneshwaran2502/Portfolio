import { mineVideo } from './mineLoop'
import { useRef, useState, useSyncExternalStore } from 'react'
import { FiArrowUpRight, FiGithub, FiGrid, FiGlobe, FiPlay, FiShoppingBag, FiMaximize2, FiX } from 'react-icons/fi'


const account = 'https://github.com/Vigneshwaran2502'
const projects = [
  {
    name:'MineLoop', type:'Sustainable mining', image:'/assets/mineloop.webp', alt:'MineLoop dashboard preview with water grades and a sample block passport',
    description:'M-sand washing leaves water trapped in settling-pit sludge.',
    work:'I helped our five-person team test the prototype at Easwari Engineering College. We checked where the pump sent each water grade and whether it stopped at the fill line.',
    flow:['Measure turbidity','Enter the reading in the dashboard','Route water by grade','Refilter Grade C'],
    challenge:'The lab instrument and the pump controller had to agree on which outlet to use.',
    solution:'We entered turbidity readings into the dashboard and routed water by grade.',
    result:'In bench tests, all three grades reached the intended jars. Grade C returned for filtration.',
    stack:['Arduino Mega','Arduino Uno','Pump control'], repo:'mineloop', video:mineVideo,
    color:'#ffbd71', x:49, y:49, surface:'solar'
  },
  {
    name:'GreenLedger', type:'Carbon accounting', image:'/assets/greenledger.webp', alt:'GreenLedger industrial category selector',
    description:'Carbon reporting at 1M1B required manual record keeping.',
    work:'I added batch IDs and categories to the ledger and updated the service that creates blocks.',
    flow:['Select a category','Record the batch ID','Add a block to the category chain','Trace the batch'],
    challenge:'A single chain mixed unrelated batches and made records harder to trace.',
    solution:'Each category has its own chain, with a batch ID on each record.',
    result:'The dashboard can trace a batch within its reporting category.',
    stack:['React','Node.js','PostgreSQL','Blockchain'],
    repo:'Blockchain', demo:'https://greenledgerblockchain.netlify.app/',
    color:'#54e899', x:23, y:18, surface:'earth'
  },
  {
    name:'FitSync', type:'Fitness management', image:'/assets/fitsync.webp', alt:'FitSync fitness center platform for admins, trainers and members',
    description:'Trainers need to turn member assignments into individual workout plans.',
    work:'I fixed how trainer dashboards load assigned members and how trainers select exercises.',
    flow:['Load assigned profiles','Select a member','Choose exercises','Assign the workout'],
    challenge:'Some assigned members were missing from workout planning.',
    solution:'I included assigned fitness profiles in the dashboard query and fixed the selection controls.',
    result:'Trainers can choose a member and assign exercises from the workout builder.',
    stack:['MongoDB','Express','React','Node.js','JWT'], repo:'FitSync',
    color:'#ff8733', x:67, y:78, surface:'bands'
  },
  {
    name:'ZeroTrust Campus', type:'Campus security', image:'/assets/zerotrust.webp', alt:'ZeroTrust Campus secure access landing page',
    description:'Students, faculty and admins need different levels of access to campus services.',
    work:'I implemented server-side role checks and recorded access decisions.',
    challenge:'Signing in alone could not determine which campus resources a user should see.',
    solution:'Cloudflare Access verifies identity, then the application checks permissions for each role.',
    result:'The deployed portal requires authentication and separates student, faculty and admin access.',
    stack:['Workers','D1','React','Cloudflare Access'],
    repo:'zerotrust-shield', demo:'https://zerotrust-campus.vigneshwaran7002.workers.dev/', restricted:true,
    color:'#91a6ba', x:80, y:47, surface:'secure'
  },
  {
    name:'EcoSense', type:'Energy monitoring', image:'/assets/eco.webp', alt:'EcoSense real-time dashboard',
    description:'Power overloads can go unnoticed without live monitoring.',
    work:'I configured the app, documented the setup and added dashboard screenshots.',
    challenge:'An overload can disappear in a stream of changing measurements.',
    solution:'Our team connected MQTT alerts to the dashboard alongside live power readings.',
    result:'The dashboard shows electrical readings, cost estimates and overload alerts in one place.',
    stack:['IoT','MQTT','React','Vite'],
    repo:'ecosense-live', demo:'https://ecosense-live.vercel.app/',
    color:'#468fff', x:68, y:13, surface:'energy'
  },
  {
    name:'PlaceLink', type:'Campus placement portal', image:'/assets/placelink.webp', alt:'PlaceLink campus placement portal and student sign-in',
    description:'Students need to see how well their résumés match a job before applying.',
    work:'I implemented résumé analysis, manual rescans and student login verification by one-time code.',
    challenge:'A missing résumé could leave the student dashboard loading indefinitely.',
    solution:'I fixed the missing-file check and added a rescan action for updated résumés.',
    result:'Students can rerun the analysis and review their match score and skill gaps.',
    stack:['React','Flask','SQLite','Redis','Groq API'], repo:'Placement-Portal-Application',
    color:'#29dcef', x:17, y:48, surface:'data'
  },
  {
    name:'RetailEdge AI', type:'Retail intelligence', icon:FiShoppingBag,
    description:'Retail teams need to spot growing checkout queues in live camera feeds.',
    work:'I updated queue tracking and corrected the camera lane boundaries.',
    challenge:'Brief changes in a camera frame made queue alerts switch on and off.',
    solution:'I used separate thresholds for entering and leaving the queue alert state.',
    result:'Queue alerts stay stable when detections fluctuate near the threshold.',
    stack:['Edge AI','Computer vision','Real-time dashboard'], repo:'SIH_2026',
    color:'#bb7aff', x:26, y:77, surface:'ringed'
  }
]

function Screenshot({project}) {
  const dialog = useRef(null)
  return <>
    <button className="preview-button" aria-label={'Enlarge '+project.name+' screenshot'}
      onClick={()=>dialog.current.showModal()}>
      <img loading="lazy" className="project-art" src={project.image} alt={project.alt}/>
      <span><FiMaximize2/></span>
    </button>
    <dialog className="preview-modal" ref={dialog} aria-label={project.name+' screenshot'}
      onClick={event=>{if(event.target===dialog.current) dialog.current.close()}}>
      <div><strong>{project.name}</strong>
        <button aria-label="Close screenshot" onClick={()=>dialog.current.close()}><FiX/></button>
      </div>
      <img src={project.image} alt={project.alt} loading="lazy"/>
    </dialog>
  </>
}

function ProjectCard({project}) {
  const {name, type, description, stack, repo, demo, restricted, image, icon: Icon, color}=project
  return <article className="project-card" style={{'--planet':color}}>
    {image ? <Screenshot project={project}/> :
      <div className="project-art diagram" aria-hidden="true"><Icon/><span>{project.type}</span></div>}
    <div className="project-copy">
      <small>{type}</small>
      <h3>{name}</h3>
      <p>{description}</p>
      {project.work && <div className="case-notes">
        <p><b>My contribution</b> {project.work}</p>
        <details key={name}><summary>{project.flow ? "Case study and workflow" : "Challenge and solution"}</summary>
          <p><b>Challenge</b>{project.challenge}</p><p><b>Solution</b>{project.solution}</p>
          {project.flow && <ol className="case-flow" aria-label={name+" workflow"}>{project.flow.map(step=><li key={step}>{step}</li>)}</ol>}
        </details>
        <p><b>Outcome</b> {project.result}</p>
      </div>}
      <ul>{stack.map(tag=><li key={tag}>{tag}</li>)}</ul>
      <div className="project-links">
        {project.video && <a href={project.video} target="_blank" rel="noreferrer"><FiPlay/> Watch on Drive</a>}
        {project.video && <a href="#mineloop">Field visits &amp; testing</a>}
        {demo && <a href={demo} target="_blank" rel="noreferrer">{restricted?'Portal · Sign-in required':'Live demo'} <FiArrowUpRight/></a>}
        {repo && <a href={account+'/'+repo} target="_blank" rel="noreferrer" aria-label={name+' on GitHub'}><FiGithub/> GitHub</a>}
      </div>
    </div>
  </article>
}

const planets=projects.filter(p=>p.surface)
const narrow = window.matchMedia('(max-width: 767px)')
function subscribe(update){
  narrow.addEventListener('change',update)
  return ()=>narrow.removeEventListener('change',update)
}
export default function Projects(){
  const [selected,select]=useState(projects[0])
  const mobile=useSyncExternalStore(subscribe,()=>narrow.matches)
  const [mode,setMode]=useState(null)
  const view=mode ?? (mobile?'cards':'galaxy')
  const [card,setCard]=useState(0)
  const grid=view==='grid'
  const index=planets.indexOf(selected)
  const step=delta=>select(planets[(index+delta+planets.length)%planets.length])
  return <>
    <small>My work</small>
    <h2>Project <span>Galaxy</span></h2>
    <div className="project-modes">
      {mobile && view!=='cards' && <button className="view-toggle" onClick={()=>setMode('cards')}>Browse cards</button>}
      {view!=='galaxy' && <button className="view-toggle" onClick={()=>setMode('galaxy')}><FiGlobe/> Explore galaxy</button>}
      {!grid && <button className="view-toggle" onClick={()=>setMode('grid')}><FiGrid/> View all {projects.length} projects</button>}
    </div>
    {view==='cards' ? <div className="project-browser">
      <div className="orbit-controls">
        <button aria-label="Previous project" onClick={()=>setCard((card+projects.length-1)%projects.length)}>←</button>
        <label>Project {card+1} of {projects.length}
          <select aria-label="Choose project" value={card} onChange={e=>setCard(Number(e.target.value))}>
            {projects.map((project,i)=><option key={project.name} value={i}>{project.name}</option>)}
          </select>
        </label>
        <button aria-label="Next project" onClick={()=>setCard((card+1)%projects.length)}>→</button>
      </div>
      <div aria-live="polite"><ProjectCard key={card} project={projects[card]}/></div>
    </div> :
    grid ? <div className="project-grid">{projects.map(project=><ProjectCard key={project.name} project={project}/>)}</div> :
      <div className="explorer">
        <div>
          <div className="star-map" onKeyDown={event=>{
            if(!['ArrowRight','ArrowLeft'].includes(event.key)) return
            event.preventDefault()
            const buttons=Array.from(event.currentTarget.querySelectorAll('button'))
            const next=(buttons.indexOf(event.target)+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length
            buttons[next].focus()
            select(planets[next])
          }} role="group" aria-label="Select a project planet">
            {planets.map(p=>
              <button key={p.name} aria-pressed={selected===p} style={{left:p.x+'%',top:p.y+'%','--planet':p.color}}
                onClick={()=>select(p)}>
                <span className={'planet '+p.surface}/>{p.name}
              </button>)}
          </div>
          <div className="orbit-controls">
            <button aria-label="Previous project" onClick={()=>step(-1)}>←</button>
            <span>{index+1} / {planets.length} · {selected.name}</span>
            <button aria-label="Next project" onClick={()=>step(1)}>→</button>
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true"><ProjectCard key={selected.name} project={selected}/></div>
      </div>}
    <a className="view-toggle" href={account}><FiGithub/> All repositories</a>
  </>
}
