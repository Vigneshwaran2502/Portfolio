import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { FiGrid, FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from 'react-icons/fi'
import './Gallery.css'

const CircularGallery = lazy(() => import('./CircularGallery'))
function album(date, category, text, files, captions) {
  return files.map((file,i) => {
    const original='/assets/' + (typeof file === 'number' ? 'gallery/' + file + '.jpg' : file)
    return {
    date, category, text, description: captions[i],
      original, image: '/reel'+original+'.webp', thumb: '/thumb'+original+'.webp'
    }
  })
}
const photos = [
  ...album('January–February 2026 training · March 2026 speech','Public speaking','Speak with Ikigai',[3,2,4,5,1],[
    'I trained with Speak with Ikigai from January through February. In March, I overcame my fear of public speaking and delivered my speech on stage.',
    'Speaking into the microphone with a smile.',
    'Moving around the stage as I spoke.',
    'Making a point with a gesture.',
    'Receiving my certificate after speaking on stage.'
  ]),
  ...album('December 2025','Hackathons','Planet Action',[6,7],['With the group at the Planet Action hackathon.','A team selfie at Planet Action.']),
  ...album('January 2026','Hackathons','Hackcelerate ’26',['pitch','team','group','finish','ceremony'].map(x=>'hackcelerate-'+x+'.jpg'),[
    'Explaining our idea to the judges.','A quick selfie with teammates.','Our group at the venue.','Time to submit our project.','The closing ceremony at the Fab Lab.'
  ]),
  ...album('April 2026','Hackathons','AWS Slingshot',[8,9],['Arriving at St. Joseph’s College with my teammates.','A break on campus during AWS Slingshot.']),
  ...album('July 2026','Hackathons','C-DAC Bug Bounty Challenge',[11,10],['Opening of the 36-hour operating system challenge at VIT Chennai.','With my teammates outside the venue at VIT Chennai.']),
  ...album('July 2026','Hackathons','MindSpark',['mindspark-demo.jpg','mindspark-award.jpg'],['Walking through our project at the laptop.','Our team receiving the award.']),
  ...album('August 2026','Workshops','MuleSoft at Easwari Engineering College',[1,2,3,4,5,6,7,8].map(n=>'mulesoft/'+n+(n<5?'.png':'.jpg')),[
    'Our introduction to MuleSoft.','Following an instructor’s walkthrough of error handling.','Working through an exercise with classmates.','Receiving a MuleSoft cap.',
    'With our instructor and faculty.','The workshop group on campus.','Our group with a MuleSoft T-shirt.','With our instructor by the workshop banner.'
  ]),
  ...album('September 2026–present · Awaiting Stage 4 results','Innovation','MineLoop · Vishwakarma Awards',[14,13,12,'mineloop-anna.png','mineloop-lab.png','mineloop-visit.webp',
    'gallery/mineloop-lab-1.jpg','gallery/mineloop-lab-2.jpg','gallery/mineloop-lab-3.jpg','mineloop-assembly.webp','mineloop-bench.webp'],[
    'Brainstorming our sustainable mining idea with our mentor.','Reviewing a sketch of MineLoop with our mentor.','A fist bump during our planning session.',
    'Our visit to Anna University’s mining department.','Inside the lab at Easwari Engineering College.','Fieldwork for MineLoop.',
    'Checking the MineLoop dashboard alongside our lab notes.',
    'Recording observations from a water sample.',
    'Working together at the lab bench with our prototype and laptops.',
    'Assembling the prototype.','The MineLoop bench setup.'
  ]),
  ...album('October 2026','Workshops','MuleSoft certificate ceremony',['mulesoft/9.jpg'],['Receiving my Salesforce Certified MuleSoft Developer certificate at the October ceremony.']),
  ...album('November 28, 2026','Community','Copado Community Chennai Grand Launch',
    [10,1,3,5,9,6,7,2,4,8].map(n=>'gallery/copado-'+n+(n>8?'.jpg':'.png')),[
      'On November 28, my classmates and I joined the Chennai launch at IIT Madras Research Park.',
      'Picking up our badges at registration.',
      'Heading into the sessions with classmates. I came curious about how developers use Copado.',
      'The Q&A helped me understand how QA managers, business analysts and developers work together.',
      'The leadership panel discussed how AI agents could change software development.',
      'I learned about Copado AI, Valo AI and how teams use AI to test Salesforce applications.',
      'Andi Giri’s advice stuck with me. As a developer, I want to understand the business problem before I start building.',
      'An unexpected reunion with Santhosh Thondiraj, who helped us prepare for the MuleSoft Developer certification.',
      'Catching up with friends and our mentor between sessions.',
      'A final group photo after a day learning how teams test and release software through CI/CD pipelines.'
    ]),
  ...album('2026','Leadership','Innovesta · Kratos ’26',['innovesta-kratos-26.jpeg'],['I organised Innovesta, the project expo at our department symposium, Kratos ’26.'])
]
const filters = ['All', ...new Set(photos.map(p=>p.category))]
const covers = [3,6,'hackcelerate-pitch.jpg',8,11,'mindspark-award.jpg','mulesoft/9.jpg','gallery/mineloop-lab-2.jpg','gallery/copado-10.jpg','innovesta-kratos-26.jpeg']
const albumKey = photo => photo.category==='Workshops'?'MuleSoft':photo.text
const albums = covers.map(file=>{
  const path='/assets/'+(typeof file==='number'?'gallery/'+file+'.jpg':file)
  const cover=photos.find(photo=>photo.original===path)
  const members=photos.filter(photo=>albumKey(photo)===albumKey(cover))
  return {...cover,text:albumKey(cover),members,date:cover.category==='Workshops'?'Training in August · Ceremony in October 2026':cover.date}
})
function Reel({items,category,onAlbum,initial=0,reduced}) {
  const [active,setActive] = useState(initial)
  const [fallback,setFallback] = useState(reduced)
  const unavailable = useCallback(()=>setFallback(true),[])
  const controls = useRef(null)
  const [grid,setGrid] = useState(false)
  const viewer = useRef(null)
  const start = useRef(null)
  const current = items[active]
  useEffect(()=>{
    if(!initial || fallback || items.length===1) return
    const timer=setInterval(()=>{
      if(controls.current){controls.current(initial);clearInterval(timer)}
    },80)
    return ()=>clearInterval(timer)
  },[initial,fallback,items.length])
  function move(step){
    const index = (active+step+items.length)%items.length
    controls.current?.(index)
    setActive(index)
  }
  function open(_,index){
    if(onAlbum){
      viewer.current.close()
      onAlbum(items[index])
      return
    }
    setActive(index)
    setGrid(false)
    if(!viewer.current.open) viewer.current.showModal()
    else {
      controls.current?.(index)
      viewer.current.scrollTop=0
      viewer.current.querySelector('.photo-close').focus()
    }
  }
  function buttons(){
    return <div className="photo-controls">
      {items.length>1 && <button aria-label="Previous photo" onClick={()=>move(-1)}><FiArrowLeft/></button>}
      <span>{active+1} / {items.length}</span>
      {items.length>1 && <button aria-label="Next photo" onClick={()=>move(1)}><FiArrowRight/></button>}
    </div>
  }
  const swipe = {
    onPointerDown:e=>{start.current=e.clientX},
    onPointerCancel:()=>{start.current=null},
    onPointerUp:e=>{
      if(start.current!==null && Math.abs(e.clientX-start.current)>40) move(e.clientX<start.current?1:-1)
      start.current=null
    }
  }
  return <div onKeyDown={e=>{
    if(grid || e.target.closest('.circular-gallery')) return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
  }}>
    <div className="photo-arc">
      {fallback || items.length===1 ?
        <div {...swipe}><img draggable="false" src={current.image} alt={current.description}
          onClick={e=>{if(Math.abs(e.clientX-start.current)<10) open(null,active)}}/></div> :
        <Suspense fallback={<span>Loading photos…</span>}>
          <CircularGallery items={items} controls={controls} onUnavailable={unavailable}
            bend={1.6} wave={0.25} gap={0.09} itemSize={1.2} itemAspect={category==='Public speaking'?0.74:1.38}
            showTitles={false} font="16px Outfit" intro={false} openOnClick={false}
            onItemClick={open} onActiveChange={setActive}/>
        </Suspense>}
    </div>
    <div aria-live="polite"><h3>{current.text}</h3><strong className="event-date">{current.date}</strong><p>{current.description}</p></div>
    {buttons()}
    <button className="photo-expand" onClick={()=>open(null,active)}><FiMaximize2/> {onAlbum ? "Open album · "+current.members.length+" photos" : "View full photo"}</button>
    {items.length>1 && <button className="photo-expand" onClick={()=>{
      setGrid(true)
      viewer.current.showModal()
      viewer.current.scrollTop=0
    }}><FiGrid/> Browse {items.length} {onAlbum?"albums":"photos"}</button>}
    <dialog ref={viewer} onClose={()=>setGrid(false)} aria-label={onAlbum?"Browse albums":grid?'Browse photos':'Full photo'} onClick={e=>{if(e.target===viewer.current) viewer.current.close()}}>
      <button className="photo-close" aria-label="Close photo" onClick={()=>viewer.current.close()}><FiX/></button>
      {grid ? <div className="photo-index">
        {items.map((photo,index)=><button key={photo.image} onClick={()=>open(null,index)}>
          <img loading="lazy" src={photo.thumb} alt={photo.description}/>
          <span>{photo.text}{onAlbum && " · "+photo.members.length}<small className="event-date">{photo.date}</small></span>
        </button>)}
      </div> : <>
      <img {...swipe} loading="lazy" draggable="false" src={current.original} alt={current.description}/>
      <h3>{current.text}</h3><strong className="event-date">{current.date}</strong><p>{current.description}</p>{buttons()}
      </>}
    </dialog>
  </div>
}
export default function Gallery({reduced}){
  const [album,setAlbum]=useState(null)
  const [last,setLast]=useState(null)
  const back=useRef(null)
  const [allPhotos,setAllPhotos]=useState(false)
  const [category,select] = useState('All')
  const visible=albums.filter(a=>category==='All'||a.category===category)
  const index=Math.max(0,visible.indexOf(last))
  function enter(a){
    setLast(a)
    setAlbum(a)
    requestAnimationFrame(()=>back.current?.focus({preventScroll:true}))
  }
  const [ready,setReady] = useState(false)
  const section = useRef(null)
  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){setReady(true);observer.disconnect()}
    },{rootMargin:'600px'})
    observer.observe(section.current)
    return ()=>observer.disconnect()
  },[])
  return <section className="journey memories" id="gallery" ref={section}>
    <h2>Beyond the Code</h2>
    <div className="photo-filters">{filters.map(f=><button key={f} aria-pressed={!allPhotos && category===f} onClick={()=>{select(f);setAlbum(null);setLast(null);setAllPhotos(false)}}> {f}</button>)}
      <button aria-pressed={allPhotos} onClick={()=>{setAlbum(null);setAllPhotos(true)}}>All {photos.length} photos</button>
    </div>
    {(album || allPhotos) && <div><button ref={back} className="photo-expand" onClick={()=>{
      setAlbum(null);setAllPhotos(false)
      requestAnimationFrame(()=>section.current.querySelector('.photo-expand')?.focus({preventScroll:true}))
    }}>← Back to albums</button></div>}
    {ready ? <Reel key={[category,album?.text,allPhotos,reduced].join('-')} category={album?.category??category}
      onAlbum={album||allPhotos?null:enter} reduced={reduced}
      items={album?.members??(allPhotos?photos:visible)} initial={album||allPhotos?0:index}/> : <div className="photo-arc"/>}
  </section>
}
