export function parseProfiles(github,hacker) {
  if (github.login !== 'Vigneshwaran2502' || !hacker.status || !hacker.models?.length ||
      ![github.public_repos,github.followers,...hacker.models.flatMap(m=>[m.solved,m.stars])].every(Number.isInteger)) {
    throw Error('Unexpected profile data. Keeping last snapshot.')
  }
  const earned=hacker.models.filter(m=>m.stars>0).map(m=>({name:m.badge_name,stars:m.stars}))
  return {date:new Date().toISOString().slice(0,10), repos:github.public_repos,followers:github.followers,
    badges:earned.length,earned,solved:hacker.models.reduce((sum,m)=>sum+m.solved,0)}
}

async function read(url) {
  const r=await fetch(url,{signal:AbortSignal.timeout(6000)})
  if(!r.ok) throw Error('Profile request failed: '+r.status)
  return r.json()
}
export async function fetchProfiles(){
  const profiles=await Promise.all([
    read('https://api.github.com/users/Vigneshwaran2502'),
    read('https://www.hackerrank.com/rest/hackers/vigneshwaran7001/badges')
  ])
  return parseProfiles(...profiles)
}
