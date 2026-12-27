import { useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi'
import './MuleSoft.css'

const root = '/assets/mulesoft/'
const photos = [
  ['9.jpg', 'Receiving my MuleSoft Developer certificate',360,210],
  ['1.png', 'Introducing MuleSoft at Easwari Engineering College',360,211],
  ['2.png', 'Our instructor explaining error handling in Mule flows',360,288],
  ['3.png', 'Working through exercises with classmates',360,205],
  ['4.png', 'Receiving a MuleSoft cap at the workshop',360,289],
  ['5.jpg', 'Workshop participants and faculty',360,270],
  ['6.jpg', 'Our MuleSoft class on campus',360,203],
  ['7.jpg', 'A MuleSoft T-shirt with the team',360,639],
  ['8.jpg', 'With classmates and our instructor',360,270]
]
const certificate = ['certificate.jpg','Salesforce Certified MuleSoft Developer · Vigneshwaran R']

export default function MuleSoft(){
  const dialog = useRef(null)
  const touch = useRef(null)
  const [index,setIndex] = useState(null)
  const [file,title] = photos[index] ?? certificate
  function open(i){
    setIndex(i)
    dialog.current.showModal()
  }
  function move(step){
    setIndex(i => i === null ? null : (i + step + photos.length) % photos.length)
  }
  function photoButton([src,caption,width,height],i){
    return <button className="mule-photo" key={src} onClick={()=>open(i)} aria-label={'Enlarge photo — '+caption}>
      <img src={'/thumb'+root+src+'.webp'} width={width} height={height} alt={caption} loading="lazy"/>
    </button>
  }
  return <article className="featured-award" id="mulesoft">
    <div className="award-cover">
      {photoButton(photos[0],0)}
      <div>
        <strong>Salesforce · Issued August 15, 2026</strong>
        <h3>Salesforce Certified MuleSoft Developer</h3>
        <p>API design, Anypoint Platform and DataWeave transformations.</p>
        <p>Credential ID 8028719</p>
        <div className="mule-actions">
          <button onClick={()=>open(null)}>View certificate</button>
          <a href="https://trailhead.salesforce.com/credentials/verification" target="_blank" rel="noreferrer">Verify with Salesforce ↗</a>
        </div>
      </div>
    </div>
    <details>
      <summary>My MuleSoft journey · 8 more photos</summary>
      <div className="mule-grid">{photos.slice(1).map((photo,i)=>photoButton(photo,i+1))}</div>
    </details>
    <dialog className="mule-view" ref={dialog} aria-label="MuleSoft viewer"
      onKeyDown={e=>{
        if(e.key==='ArrowLeft') move(-1)
        if(e.key==='ArrowRight') move(1)
      }}
      onTouchStart={e=>{touch.current=e.touches.length===1 ? e.touches[0] : null}}
      onTouchEnd={e=>{
        if(!touch.current) return
        const {clientX,clientY}=e.changedTouches[0]
        const dx=clientX-touch.current.clientX
        if(Math.abs(dx)>Math.max(50,Math.abs(clientY-touch.current.clientY)*1.5)) move(dx<0?1:-1)
        touch.current=null
      }}>
      <div className="mule-bar">
        <span aria-live="polite">{index===null?'Certificate':(index+1)+' / '+photos.length} · {title}</span>
        <button aria-label="Close viewer" onClick={()=>dialog.current.close()}><FiX/></button>
      </div>
      <img src={root+file} loading="lazy" alt={title}/>
      <div className="mule-bar">
        {index!==null && <button aria-label="Previous photo" onClick={()=>move(-1)}><FiChevronLeft/></button>}
        <a href={root+file} target="_blank" rel="noreferrer">Open full size ↗</a>
        {index!==null && <button aria-label="Next photo" onClick={()=>move(1)}><FiChevronRight/></button>}
      </div>
    </dialog>
  </article>
}
