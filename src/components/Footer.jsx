import { github, linkedin } from '../profile'
import { useEffect, useRef } from 'react';
import { FiGithub, FiLinkedin, FiHeart } from 'react-icons/fi';

function DoomWalk(){
  const lane = useRef(null)
  useEffect(()=>{
    const el = lane.current
    const observer = new IntersectionObserver(([entry])=>{
      el.style.setProperty('--duration', (el.clientWidth + 90) / 105 + 's')
      if(entry.intersectionRatio >= .8) el.classList.add('in-view')
      else if(!entry.isIntersecting) el.classList.remove('in-view')
    }, {threshold:[0,.8]})
    observer.observe(el)
    return ()=>observer.disconnect()
  },[])
  return <div className="doom-lane" ref={lane} aria-hidden="true"><div className="doom-walk"/></div>
}

const Footer = () => (
  <footer
    className="py-3 border-t"
    style={{
      background: 'transparent',
      borderColor: 'rgba(255,255,255,0.07)',
    }}
  >
    <DoomWalk/>
    <div className="pt-4 max-w-7xl mx-auto px-6 flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr] items-center gap-4">
      <p className="text-sm" style={{ color: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace' }}>
        <span style={{ color: 'var(--accent)' }}>{'<V />'}</span> © {new Date().getFullYear()} Vigneshwaran
      </p>

      <p className="text-sm flex items-center gap-1.5" style={{ color: 'var(--muted)' }}>
        Built with <FiHeart style={{ color: 'var(--accent)' }} size={13} /> React + Tailwind + Framer Motion
      </p>

      <div className="flex items-center gap-4 lg:justify-self-end">
        {[
          { icon: <FiGithub size={17} />, href: github },
          { icon: <FiLinkedin size={17} />, href: linkedin },
        ].map((s, i) => (
          <a
            key={i}
            href={s.href}
            aria-label={s.href === github ? "GitHub" : "LinkedIn"}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:underline"
            style={{ color: 'var(--muted)' }}
          >
            {s.icon}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
