import { env } from 'node:process'
import { createHmac } from 'node:crypto'
import { isIP } from 'node:net'
import { email } from '../src/profile.js'

// Check every limit before reserving any quota. One Redis transaction across instances.
const reserve = `
local wait = 0
for i,key in ipairs(KEYS) do
  if tonumber(redis.call('GET',key) or '0') >= tonumber(ARGV[2*i-1]) then
    wait = math.max(wait,redis.call('TTL',key),1)
  end
end
if wait > 0 then return wait end
for i,key in ipairs(KEYS) do
  if redis.call('INCR',key) == 1 then redis.call('EXPIRE',key,ARGV[2*i]) end
end
return 0`

export function createContact(config, request = fetch) {
  const {RESEND_API_KEY,CONTACT_FROM,TURNSTILE_SITE_KEY,TURNSTILE_SECRET_KEY,
    UPSTASH_REDIS_REST_URL,UPSTASH_REDIS_REST_TOKEN,SITE_URL}=config
  const ready=Boolean(RESEND_API_KEY && CONTACT_FROM && TURNSTILE_SITE_KEY && TURNSTILE_SECRET_KEY &&
    UPSTASH_REDIS_REST_TOKEN && /^https:\/\/[a-z0-9.-]+\.upstash\.io\/?$/i.test(UPSTASH_REDIS_REST_URL))
  const hash=value=>createHmac('sha256',UPSTASH_REDIS_REST_TOKEN).update(value).digest('hex')
  return async function contact(req,res) {
    function reply(status,data={},headers={}) {
      res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store',...headers})
      res.end(JSON.stringify(data))
    }
    if(req.method==='GET') return reply(200,ready?{ready,siteKey:TURNSTILE_SITE_KEY}:{ready})
    if(req.method!=='POST') return reply(405)
    if(!ready) return reply(503)
    if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||'')) return reply(415)
    if(req.headers['sec-fetch-site'] && req.headers['sec-fetch-site']!=='same-origin') return reply(403)
    if(Number(req.headers['content-length'])>8192) return reply(413)
    let data=req.body
    try {
      if(data===undefined){
        req.setEncoding('utf8')
        data=''
        for await(const chunk of req){
          data+=chunk
          if(data.length>8192) return reply(413)
        }
      }
      if(typeof data==='string') data=JSON.parse(data)
    } catch {return reply(400)}
    if(!data || data.website || !['name','email','message'].every(k=>typeof data[k]==='string' && data[k].trim())) return reply(400)
    const {name,email:sender,message,token}=data
    if(name.length>140 || /[\r\n]/.test(name) || sender.length>140 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(sender) || message.length>1000) return reply(400)
    if(typeof token!=='string'||!token.trim()||token.length>2048) return reply(403)
    const ip=config.VERCEL==='1'?req.headers['x-real-ip']:req.socket?.remoteAddress
    if(!isIP(ip)) return reply(503)
    try {
      const check=await request('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
        method:'POST',signal:AbortSignal.timeout(4000),headers:{'Content-Type':'application/json'},
        body:JSON.stringify({secret:TURNSTILE_SECRET_KEY,response:token,remoteip:ip})})
      if(!check.ok) return reply(503)
      const proof=await check.json()
      const hosts=SITE_URL?[new URL(SITE_URL).hostname]:['localhost','127.0.0.1']
      if(proof.success!==true || proof.action!=='contact' || !hosts.includes(proof.hostname)) return reply(403)

      const address=sender.trim().toLowerCase()
      const identity=hash(ip)
      const limits=[
        ['cooldown:'+identity,1,30],
        ['ip:'+identity,3,600],
        ['email:'+hash(address),5,86400],
        ['duplicate:'+hash(address+'\n'+message.trim().toLowerCase().replace(/\s+/g,' ')),1,600],
        ['total',30,86400]
      ]
      const keys=limits.map(([id])=>'{portfolio-contact}:'+id)
      const redis=await request(UPSTASH_REDIS_REST_URL,{
        method:'POST',signal:AbortSignal.timeout(4000),
        headers:{Authorization:'Bearer '+UPSTASH_REDIS_REST_TOKEN,'Content-Type':'application/json'},
        body:JSON.stringify(['EVAL',reserve,keys.length,...keys,...limits.flatMap(([,max,seconds])=>[max,seconds])])})
      if(!redis.ok) return reply(503)
      const {result:wait}=await redis.json()
      if(!Number.isInteger(wait)||wait<0) return reply(503)
      if(wait) return reply(429,{retryAfter:wait},{'Retry-After':String(wait)})
    } catch {return reply(503)}
    try {
      const result=await request('https://api.resend.com/emails',{
        method:'POST',signal:AbortSignal.timeout(9000),
        headers:{Authorization:'Bearer '+RESEND_API_KEY,'Content-Type':'application/json'},
        body:JSON.stringify({from:CONTACT_FROM,to:[email],reply_to:sender,
          subject:'Portfolio inquiry from '+name,text:[message,name,sender].join('\n\n')})})
      if(!result.ok || !(await result.json()).id) return reply(502)
      return reply(200,{accepted:true})
    } catch {return reply(502)}
  }
}
export default createContact(env)
