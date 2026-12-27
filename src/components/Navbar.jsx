import GooeyNav from './GooeyNav'
import { FiArrowUp } from 'react-icons/fi'
import ScrollRunner from './ScrollRunner'
import './ScrollTrack.css'
import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { FiZap, FiSun, FiMoon, FiMenu, FiX, FiChevronDown, FiDownload, FiFileText } from 'react-icons/fi';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Coding', href: '#coding' },
  { label: 'Beyond the Code', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const journey = navLinks.slice(4,-1)
const desktopQuery = window.matchMedia('(min-width: 1024px)')
function observeDesktop(update){
  desktopQuery.addEventListener('change',update)
  return ()=>desktopQuery.removeEventListener('change',update)
}
function SectionLinks({active,go,desktop=false,light}){
  const [pending,setPending] = useState(null)
  useEffect(()=>{
    if(pending===null) return
    let timer
    function reset(){
      clearTimeout(timer)
      timer=setTimeout(()=>setPending(null),160)
    }
    reset()
    window.addEventListener('scroll',reset)
    return ()=>{clearTimeout(timer);window.removeEventListener('scroll',reset)}
  },[pending])
  const [open,setOpen] = useState(false)
  const trigger = React.useRef(null)
  const group = React.useRef(null)
  useEffect(()=>{
    if(!open) return
    function outside(e){ if(!group.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown',outside)
    return ()=>document.removeEventListener('pointerdown',outside)
  },[open])
  function item(link){
    return <li key={link.href}><button aria-current={active===link.label?'location':undefined}
      onClick={()=>{setOpen(false);go(link.href)}}>{link.label==='Coding'?'Coding profiles':link.label}</button></li>
  }
  const groupProps = {
    ref:group,
    onBlur:e=>{if(!e.currentTarget.contains(e.relatedTarget)) setOpen(false)},
    onKeyDown:e=>{if(e.key==='Escape' && open){e.stopPropagation();setOpen(false);trigger.current.focus()}}
  }
  const menu = open && <ul className="site-links">
    {['Professional','Academic','Personal'].map((title,i)=>
      <React.Fragment key={title}>
        <li className="journey-heading">{title}</li>
        {[journey.slice(0,3),journey.slice(3,5),journey.slice(5)][i].map(item)}
      </React.Fragment>)}
  </ul>
  const inJourney = journey.some(l=>l.label===active)
  if(desktop){
    const items = [...navLinks.slice(0,4),{
      label:'Journey',groupProps,menu,trigger,open
    },navLinks.at(-1)]
    const current = inJourney ? 4 : active==="Contact" ? 5 : navLinks.findIndex(l=>l.label===active)
    return <GooeyNav items={items} activeIndex={open?4:pending??current}
      theme={light?'light':'dark'} frame={false} color="#f6a556" activeTextColor="#241509"
      particleCount={7} animationTime={410} spread={22} timeVariance={80} wobble={0.2}
      onChange={(index,link)=>{
        if(link.groupProps){setOpen(!open);return}
        setOpen(false)
        setPending(index)
        go(link.href)
      }}/>
  }
  return <>
    {navLinks.slice(0,4).map(item)}
    <li {...groupProps} className="path-group">
      <button ref={trigger} aria-expanded={open} className={inJourney?'current':''} onClick={()=>setOpen(!open)}>
        Journey <FiChevronDown aria-hidden="true"/>
      </button>
      {menu}
    </li>
    {item(navLinks.at(-1))}
  </>
}

const Navbar = ({ light, toggleTheme, quiet, toggleEffects }) => {
  const desktop = React.useSyncExternalStore(observeDesktop,()=>desktopQuery.matches)
  const [showTop,setShowTop] = useState(false)
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [slot,setSlot] = useState('home');
  const [themeVisit,setThemeVisit] = useState(false);
  const themeTimer = React.useRef();
  useEffect(()=>{
    if(!menuOpen) return
    function close(){ setMenuOpen(false) }
    function outside(event){ if(!event.target.closest('.portfolio-nav')) close() }
    document.addEventListener('pointerdown',outside)
    document.addEventListener('focusin',outside)
    window.addEventListener('scroll',close,{passive:true})
    desktopQuery.addEventListener('change',close)
    return ()=>{
      document.removeEventListener('pointerdown',outside)
      document.removeEventListener('focusin',outside)
      window.removeEventListener('scroll',close)
      desktopQuery.removeEventListener('change',close)
    }
  },[menuOpen])
  function changeTheme(){
    toggleTheme();
    setThemeVisit(true);
    clearTimeout(themeTimer.current);
    themeTimer.current = setTimeout(()=>setThemeVisit(false),2200);
  }
  const track = React.useRef(null);

  useEffect(() => {
    let lastY = window.scrollY;
    let stopWalking;
    const bar = track.current;
    const sections = navLinks.map(link=>document.querySelector(link.href));
    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollY = Math.min(maxScroll, Math.max(0, window.scrollY));
      const delta = scrollY - lastY;
      lastY = scrollY;
      const style = bar.style;
      style.setProperty('--read', scrollY / maxScroll);
      if (delta) {
        style.setProperty('--facing', delta > 0 ? 1 : -1);
        bar.classList.add('walking');
        clearTimeout(stopWalking);
        stopWalking = setTimeout(() => bar.classList.remove('walking'), 420);
      }
      setScrolled(scrollY > 50);
      setShowTop(scrollY > window.innerHeight * 0.85);

      const index = sections.findLastIndex(el=>el && el.getBoundingClientRect().top <= Math.max(160,window.innerHeight*.3));
      const link = navLinks[Math.max(0,index)];
      setActive(link.label);
      setSlot(link.href.slice(1));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    const observer = new ResizeObserver(handleScroll);
    observer.observe(document.body);
    window.addEventListener('resize', handleScroll);
    return () => {
      clearTimeout(themeTimer.current);
      clearTimeout(stopWalking);
      observer.disconnect();
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollTo = (href) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (!el) return;
    
    setMenuOpen(false);
    
    el.tabIndex = -1;
    el.focus({preventScroll:true});
    el.scrollIntoView({behavior: quiet || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  };

  return (
    <>
      <div ref={track} className="scroll-track" aria-hidden="true" style={{'--facing':1}}>
        <ScrollRunner slot={themeVisit ? 'theme' : slot}/>
      </div>

      <Motion.nav
        onKeyDown={e=>{if(e.key==='Escape' && menuOpen){setMenuOpen(false);e.currentTarget.querySelector('[aria-label="Navigation menu"]').focus()}}}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`portfolio-nav fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-xl border-b border-white/10'
            : 'bg-transparent'
        }`}
        style={scrolled ? { background: 'var(--nav)' } : {}}
      >
        <div className="max-w-7xl mx-auto px-2 sm:px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Motion.a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
            whileHover={{ scale: 1.05 }}
            className="font-mono text-xl font-bold cursor-target"
            style={{ color: 'var(--accent)', textShadow: light ? 'none' : '0 0 12px var(--accent)' }}
          >
            {'<V />'}
          </Motion.a>

          {/* Desktop Links */}
          {desktop && <SectionLinks desktop light={light} active={active} go={scrollTo}/>}
          {desktop && <button className="theme-switch" aria-label="Reduce effects" title="Reduce effects" aria-pressed={quiet} onClick={toggleEffects}><FiZap/></button>}
          <button className="theme-switch" onClick={changeTheme}
            aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>
            {light ? <FiMoon size={20}/> : <FiSun size={20}/>}
          </button>
          {/* Resume Button */}
          <div className="flex items-center">
            <Motion.a
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(233,154,88,0.4)' }}
              whileTap={{ scale: 0.95 }}
              href="/assets/Vigneshwaran_Resume.pdf"
              rel="noopener noreferrer"
              target="_blank"
              className="flex items-center gap-2 min-h-11 px-2 sm:px-4 py-2 rounded-lg text-sm font-semibold border transition-all duration-200 cursor-target"
              style={{
                borderColor: 'var(--accent)',
                color: 'var(--accent)',
                background: 'rgba(233,154,88,0.05)',
              }}
            >
              <FiFileText aria-hidden="true" size={16} />
              <span><span className="hidden min-[360px]:inline">View </span>résumé</span>
            </Motion.a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden grid place-items-center size-11 shrink-0 text-[var(--ink)] cursor-target"
            aria-label="Navigation menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <Motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden max-h-[calc(100dvh-112px)] overflow-y-auto border-t border-white/10"
              style={{ background: 'var(--nav)' }}
            >
              <ul className="site-links flex flex-col px-6 py-3">
                <SectionLinks active={active} go={scrollTo}/>
                <li><button onClick={toggleEffects} aria-pressed={quiet}><FiZap/> Reduce effects · {quiet?"On":"Off"}</button></li>
                <li>
                  <a
                    href="/assets/Vigneshwaran_Resume.pdf"
                    download="Vigneshwaran_Resume.pdf"
                    target="_blank"
                    className="flex items-center gap-2 text-sm font-semibold py-2 cursor-target"
                    style={{ color: 'var(--accent)' }}
                  >
                    <FiDownload size={14} /> Download Resume
                  </a>
                </li>
              </ul>
            </Motion.div>
          )}
        </AnimatePresence>
      </Motion.nav>
      {showTop && !menuOpen && <button className="return-top" aria-label="Back to top" title="Back to top"
        onClick={()=>{
          if(location.hash) history.replaceState(null,'',location.pathname+location.search)
          scrollTo('#home')
        }}><FiArrowUp aria-hidden="true"/></button>}
    </>
  );
};

export default Navbar;
