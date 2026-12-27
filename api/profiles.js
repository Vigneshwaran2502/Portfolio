import { fetchProfiles } from '../scripts/profile-data.mjs'

let snapshot
let pending
let refreshAfter = 0
export default async function profiles(req,res) {
  if (req.method !== 'GET') {
    res.writeHead(405,{Allow:'GET'})
    return res.end()
  }
  if (Date.now() >= refreshAfter) {
    pending ??= fetchProfiles().then(value=>{
      snapshot=value
      refreshAfter=Date.now()+604800000
    }).catch(()=>{
      refreshAfter=Date.now()+3600000
    }).finally(()=>{pending=null})
    await pending
  }
  const seconds=Math.max(0,Math.floor((refreshAfter-Date.now())/1000))
  res.writeHead(snapshot?200:503,{
    'Content-Type':'application/json',
    'Cache-Control':'public, max-age=300, s-maxage='+seconds+', stale-if-error=604800'
  })
  res.end(JSON.stringify(snapshot??{}))
}
