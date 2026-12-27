import './components/Projects.css'
import savedStats from './profileStats.json'
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';


import Experience from './components/Experience';
import Gallery from './components/Gallery';

import Footer from './components/Footer';
const Skills = React.lazy(()=>import('./components/Skills'))
const Projects = React.lazy(()=>import('./components/Projects'))
const Contact = React.lazy(()=>import('./components/Contact'))

// Keep section targets mounted so menu links, keyboard focus and scroll tracking
// still work while the section's module is loading.
function DeferredSection({id,children}) {
  const ref=React.useRef(null)
  const [ready,setReady]=React.useState(()=>location.hash==='#'+id || !window.IntersectionObserver)
  React.useEffect(()=>{
    if(ready) return
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)) setReady(true)
    },{rootMargin:'550px 0px'})
    observer.observe(ref.current)
    return ()=>observer.disconnect()
  },[id,ready])
  const space=<div className="section-space" aria-hidden="true" />
  return <section id={id} ref={ref} onFocus={()=>setReady(true)}
    className={id==='projects'?'project-section':'py-28 relative overflow-hidden'}>
    {ready?<React.Suspense fallback={space}>{children}</React.Suspense>:space}
  </section>
}

const GlowCursor = React.lazy(()=>import('./components/GlowCursor'));
const Galaxy = React.lazy(()=>import('./components/Galaxy'));

const pointer = window.matchMedia('(min-width: 801px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
function subscribePointer(listener) {
  pointer.addEventListener('change', listener);
  return () => pointer.removeEventListener('change', listener);
}

function App() {
  const [stats,setStats]=React.useState(savedStats)
  React.useEffect(()=>{
    if(Date.now()-Date.parse(savedStats.date)<7*86400000) return
    const controller=new AbortController()
    fetch('/api/profiles',{signal:controller.signal}).then(r=>r.ok?r.json():null).then(next=>{
      if(next?.date>savedStats.date && Number.isInteger(next.repos) && Array.isArray(next.earned)) setStats(next)
    }).catch(()=>{/* Keep the bundled snapshot on static hosts or offline. */})
    return ()=>controller.abort()
  },[])
  const [quiet,setQuiet]=React.useState(()=>{
    try{return localStorage.getItem('reduce-effects')==='true'}catch{return false}
  })
  const reduce=quiet || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  React.useLayoutEffect(()=>{
    document.documentElement.classList.toggle('reduce-effects',reduce)
    try{localStorage.setItem('reduce-effects',String(quiet))}catch{/* optional preference */}
  },[quiet,reduce])
  const introVideo=React.useRef(null)
  const [light, setLight] = React.useState(() => {
    try { return localStorage.getItem('portfolio-theme') === 'light'; }
    catch { return false; }
  });
  React.useLayoutEffect(() => {
    const theme = light ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); }
    catch { /* Storage can be disabled. */ }
  }, [light]);
  const showGlow = React.useSyncExternalStore(subscribePointer, () => pointer.matches);
  const [intro, setIntro] = React.useState(() =>
    !reduce && !window.location.hash && !navigator.connection?.saveData && !['slow-2g','2g'].includes(navigator.connection?.effectiveType)
  );
  React.useEffect(() => {
    if (!intro) return;
    const video = introVideo.current;
    if (video) video.playbackRate = 1.35;
    const finish = () => setIntro(false);
    const escape = event => { if (event.key === 'Escape') finish(); };
    const startTimer=window.setTimeout(()=>{
      if(!introVideo.current?.currentTime) finish()
    },2200)
    const timer = window.setTimeout(finish, 12000);
    window.addEventListener('keydown', escape);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(timer);
      window.removeEventListener('keydown', escape);
    };
  }, [intro]);

  React.useLayoutEffect(() => {
    if (intro || !window.location.hash) return;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, [intro]);

  if (intro) return (
    <main className="tracker-intro">
      <video ref={introVideo}
        src={window.matchMedia('(max-width: 700px)').matches?'/assets/tracker-mobile.webm':'/assets/tracker.webm'} autoPlay muted playsInline
        aria-label="Searching for Vigneshwaran. Profile found."
        onEnded={() => setIntro(false)} onError={() => setIntro(false)}
      />
      <button onClick={() => setIntro(false)}>Skip intro →</button>
    </main>
  );
  return (
    <div style={{ background: 'transparent', minHeight: '100vh', scrollBehavior: 'smooth', position: 'relative' }}>
      <React.Suspense fallback={null}>
      {reduce || light || !showGlow ? <div className={light?"atmosphere":"quiet-stars"} aria-hidden="true" /> : <Galaxy
        mouseRepulsion
        mouseInteraction
        density={1}
        glowIntensity={0.17}
        saturation={0}
        hueShift={140}
        twinkleIntensity={0.3}
        rotationSpeed={0.1}
        repulsionStrength={2}
        autoCenterRepulsion={0}
        starSpeed={0.5}
        speed={1}
        transparent={false}
      />}
      {!reduce && showGlow && !light && <GlowCursor
        aria-hidden="true"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100, mixBlendMode: 'screen' }}
        color="#e99a58"
        secondaryColor="#ffd6a5"
        quality="medium"
        maxDevicePixelRatio={1}
        linger={0.85}
        intensity={0.75}
      />}
      </React.Suspense>
      <a className="skip-main" href="#content">Skip to content</a>
      <Navbar quiet={quiet} toggleEffects={()=>setQuiet(value=>!value)} light={light} toggleTheme={() => setLight(value => !value)} />
      <main id="content" tabIndex={-1}>
        <Hero />
        <About />
        <DeferredSection id="skills"><Skills /></DeferredSection>
        <DeferredSection id="projects"><Projects /></DeferredSection>
        <Experience stats={stats} />
        <Gallery reduced={reduce}/>
        <DeferredSection id="contact"><Contact /></DeferredSection>
      </main>
      <Footer />
    </div>
  );
}

export default App;
