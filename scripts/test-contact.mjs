import assert from 'node:assert/strict'
import { createContact } from '../api/contact.js'
import { email } from '../src/profile.js'

const config={RESEND_API_KEY:'mock',CONTACT_FROM:'demo@example.com',TURNSTILE_SITE_KEY:'public',
  TURNSTILE_SECRET_KEY:'secret',UPSTASH_REDIS_REST_TOKEN:'private',UPSTASH_REDIS_REST_URL:'https://example.upstash.io'}
const data={name:'Local test',email:'visitor@example.org',message:'Test only',token:'proof'}
const ok=value=>({ok:true,json:async()=>value})
let sent=0,delay=0,failure='',command
const mock=async(url,options)=>{
  const body=JSON.parse(options.body)
  if(url.includes('cloudflare.com'))return ok({success:failure!=='bot',hostname:failure==='host'?'bad.example':'localhost',action:'contact'})
  if(url.includes('upstash.io')){
    command=body
    if(failure==='redis') throw Error()
    return ok({result:delay})
  }
  assert.equal(url,'https://api.resend.com/emails')
  assert.deepEqual(body.to,[email])
  assert.equal(body.reply_to,data.email)
  sent++
  return failure==='mail'?{ok:false}:ok({id:'mock'})
}
async function check(expected,changes={},settings=config){
  let status,headers
  await createContact(settings,mock)({method:'POST',headers:{'content-type':'application/json'},socket:{remoteAddress:'127.0.0.1'},body:{...data,...changes}},
    {writeHead(code,h){status=code;headers=h},end(){}})
  assert.equal(status,expected)
  if(status===429)assert.equal(headers['Retry-After'],String(delay))
}
await check(503,{}, {})
for(const changes of [{website:'spam'},{message:' '},{email:'bad'},{name:'A\nB'},{message:'a'.repeat(1001)}])await check(400,changes)
await check(403,{token:''})
for(const reason of ['host','bot','redis']){
  failure=reason
  await check(reason==='redis'?503:403)
}
failure=''
delay=600
await check(429)
assert.equal(sent,0)
assert.deepEqual(command.slice(8),[1,30,3,600,5,86400,1,600,30,86400])
assert.ok(!JSON.stringify(command).includes(data.email))
const duplicate=command[6]
await check(429,{message:'  TEST   only '})
assert.equal(command[6],duplicate)
delay=0
await check(200)
failure='mail'
await check(502)
assert.equal(sent,2)
console.log('Contact validation, verification, quota, privacy and delivery mocks passed')
