import { email, github, linkedin } from '../profile'
import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { FiSend, FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [siteKey,setSiteKey]=useState('')
  const ready=Boolean(siteKey)
  const [token,setToken]=useState('')
  const [wait,setWait]=useState(0)
  const widget=React.useRef(null)
  const container=React.useRef(null)
  React.useEffect(()=>{
    if(!wait) return
    const timer=setTimeout(()=>setWait(wait-1),1000)
    return ()=>clearTimeout(timer)
  },[wait])
  React.useEffect(()=>{
    if(!siteKey) return
    const el=container.current
    // Turnstile's horizontal widget needs 300 CSS pixels even on narrow phones.
    const fit = () => {
      const width = el.parentElement.clientWidth
      el.style.zoom = width > 0 ? Math.min(1, width / 300) : 1
    }
    fit()
    const resize = new ResizeObserver(fit)
    resize.observe(el.parentElement)
    let stopped=false
    const failed=()=>{
      if(!stopped){setToken('');setStatus('Verification unavailable. Refresh the page or use the email link below.')}
    }
    function render(){
      if(stopped || widget.current != null) return
      fit()
      el.replaceChildren()
      try{
        widget.current=window.turnstile.render(el,{
          sitekey:siteKey,action:'contact',size:'flexible',
          callback:value=>{setToken(value);setStatus('')},
          'expired-callback':()=>setToken(''),
          'error-callback':failed
        })
      }catch{failed()}
    }
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) return
      observer.disconnect()
      if(window.turnstile){render();return}
      let script=document.getElementById('turnstile-api')
      if(!script){
        script=document.createElement('script')
        script.id='turnstile-api'
        script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
        script.async=true
        document.head.append(script)
      }
      script.addEventListener('load',render,{once:true})
      script.addEventListener('error',failed,{once:true})
    },{rootMargin:'400px'})
    observer.observe(el)
    return ()=>{
      stopped=true
      resize.disconnect()
      observer.disconnect()
      if(widget.current!=null) window.turnstile?.remove(widget.current)
      widget.current=null
    }
  },[siteKey])
  const [status,setStatus] = useState('');
  const [sending,setSending] = useState(false);
  React.useEffect(()=>{
    const controller = new AbortController()
    fetch('/api/contact',{signal:controller.signal}).then(r=>r.json()).then(data=>setSiteKey(data.ready?data.siteKey:'')).catch(()=>{})
    return ()=>controller.abort()
  },[])
  const handleChange = e => {setStatus('');setForm({ ...form, [e.target.name]: e.target.value })};
  const subject = encodeURIComponent('Portfolio inquiry from ' + form.name);
  const body = encodeURIComponent([form.message, '', form.name, form.email].join('\n'));
  const draft = 'mailto:' + email + '?subject=' + subject + '&body=' + body;
  async function handleSubmit(e){
    e.preventDefault()
    if(sending || wait || (ready && !token)) return
    if(!form.name.trim() || !form.message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)){
      setStatus('Please enter your name, a valid email address and a message.')
      return
    }
    if(!ready){window.location.href=draft;return}
    const website = e.currentTarget.elements.website.value
    setSending(true)
    setStatus('Sending…')
    try{
      const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...form,website,token}),signal:AbortSignal.timeout(20000)})
      if(response.status===429){
        setWait(Number(response.headers.get('Retry-After'))||30)
        setStatus('This message was repeated or a sending limit was reached. You can also email me directly.')
        return
      }
      if(response.status===403){setStatus('Please complete verification again.');return}
      if(response.status===503){setStatus('The contact service is unavailable. Please use the email link below.');return}
      if(!response.ok || !(await response.json()).accepted) throw Error()
      setForm({name:'',email:'',message:''})
      setWait(30)
      setStatus('Thank you. Your message was accepted for delivery.')
    }catch{setStatus('Delivery could not be confirmed. Please try again or use the email link below.')}
    finally{
      setSending(false)
      setToken('')
      if(widget.current!=null) window.turnstile?.reset(widget.current)
    }
  }

  const socials = [
    {
      icon: <FiGithub size={20} />,
      label: 'GitHub',
      href: github,
      color: 'var(--ink)',
    },
    {
      icon: <FiLinkedin size={20} />,
      label: 'LinkedIn',
      href: linkedin,
      color: 'var(--accent)',
    },
    {
      icon: <FiMail size={20} />,
      label: 'Email',
      href: 'mailto:'+email,
      color: 'var(--accent)',
    },
  ];

  const inputClass = {
    background: 'var(--field)',
    border: '1px solid var(--field-border)',
    color: 'var(--ink)',
    borderRadius: '12px',
    padding: '12px 16px',
    width: '100%',
    fontFamily: 'Inter, sans-serif',
    fontSize: '16px',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  };

  return (
    <>
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,184,117,0.07) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12"
        >
          <span
            className="text-xs font-mono font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: 'var(--accent)' }}
          >
            Let's Connect
          </span>
          <h2
            className="text-4xl md:text-5xl font-black text-[var(--ink)]"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Get in{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, var(--accent), var(--highlight))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Touch
            </span>
          </h2>
          <p className="mt-4 text-sm max-w-md mx-auto" style={{ color: 'var(--muted)' }}>
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </Motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-start">
          {/* Left — Info */}
          <Motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-[var(--ink)] mb-3">Opportunities &amp; collaboration</h3>
            <p className="text-sm leading-relaxed mb-6" style={{color:'var(--muted)'}}>
              I’m open to full-stack development and API integration roles. Tell me about the team, the problem you’re solving and how I can help.
            </p>

            {/* Contact info */}
            <div className="space-y-4 mb-8">
              {[
                { icon: <FiMail size={16} />, text: email, color: 'var(--accent)' },
                { icon: <FiMapPin size={16} />, text: 'Chennai, Tamil Nadu, India', color: 'var(--highlight)' },
                { icon: <FiPhone size={16} />, text: '+91 824 896 4979', color: 'var(--accent)' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `color-mix(in srgb, ${item.color} 10%, transparent)`, color: 'var(--item-ink, ' + item.color + ')' }}
                  >
                    {item.icon}
                  </span>
                  <span className="text-sm" style={{ color: 'var(--muted)' }}>{item.text}</span>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <Motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="flex items-center whitespace-nowrap min-h-11 gap-1 px-2 sm:px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 cursor-target"
                  style={{
                    background: 'var(--field)',
                    borderColor: 'rgba(255,255,255,0.1)',
                    color: 'var(--muted)',
                  }}
                >
                  <span style={{ color: 'var(--item-ink, ' + s.color + ')' }}>{s.icon}</span>
                  {s.label}
                </Motion.a>
              ))}
            </div>
          </Motion.div>

          {/* Right — Form */}
          <Motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="p-4 sm:p-7 rounded-2xl border"
              style={{
                background: 'var(--panel)',
                borderColor: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
              }}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden="true"/>
                  <fieldset disabled={sending} className="space-y-4 min-w-0">
                  <div>
                    <label htmlFor="visitor-name" className="block text-xs font-semibold mb-2" style={{ color: 'var(--muted)' }}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name" autoComplete="name" id="visitor-name" maxLength={140}
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Alex Morgan"
                      style={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="visitor-email" className="block text-xs font-semibold mb-2" style={{ color: 'var(--muted)' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email" autoComplete="email" id="visitor-email" maxLength={140}
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      style={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="visitor-message" className="block text-xs font-semibold mb-2" style={{ color: 'var(--muted)' }}>
                      Message
                    </label>
                    <textarea
                      name="message" id="visitor-message" maxLength={1000}
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Hi Vignesh, I'd love to collaborate on..."
                      style={{ ...inputClass, resize: 'vertical', minHeight: '120px' }}
                    />
                  </div>
                  <p className="text-center text-sm text-[var(--muted)]">{ready?'Your message goes directly to my inbox.':'Opens a draft in your email app. Review it there and press Send.'}</p>
                  {ready && <div key="horizontal-turnstile" className="w-full"><div ref={container} data-size="flexible" className="w-full min-h-[65px] [&>div]:w-full [&>div]:leading-none" /></div>}
                  <Motion.button disabled={sending || wait>0 || (ready && !token)}
                    whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(233,154,88,0.35)' }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"

                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all cursor-target"
                    style={{
                      background: 'linear-gradient(135deg, var(--accent), var(--highlight))',
                      color: 'var(--on-accent)',

                    }}
                  >
                    <FiSend size={15} /> {sending?'Sending…':wait?'Retry in '+(wait>60?Math.ceil(wait/60)+' min':wait+'s'):!ready?'Open email app':token?'Send message':'Complete verification'}
                  </Motion.button>
                  </fieldset>
                  <p role="status" className="text-sm text-[var(--ink)]">{status}</p>
                  <div className="flex flex-wrap gap-x-4 items-center text-sm text-[var(--accent)]">
                    <a className="break-all underline" href={draft}>{email}</a>
                    <button type="button" className="min-h-11" onClick={async()=>{
                      try{await navigator.clipboard.writeText(email);setStatus('Email copied.')}
                      catch{setStatus('Select the email address to copy it.')}
                    }}>Copy email</button>
                  </div>
                </form>
            </div>
          </Motion.div>
        </div>
      </div>
    </>
  );
};

export default Contact;
