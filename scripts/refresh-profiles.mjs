import { readFile, writeFile, rename } from 'node:fs/promises'
import { argv } from 'node:process'
import { fetchProfiles } from './profile-data.mjs'
const target=new URL('../src/profileStats.json',import.meta.url)
async function refresh() {
  const previous=JSON.parse(await readFile(target,'utf8'))
  if(argv.includes('--weekly') && Date.now()-Date.parse(previous.date)<7*86400000) return
  const next=await fetchProfiles()
  const temp=new URL(target.href+'.tmp')
  await writeFile(temp,JSON.stringify(next,null,2)+'\n')
  await rename(temp,target)
  console.log('Updated public profile snapshot.')
}
refresh().catch(e=>console.warn(e.message,'Using saved profile data.'))
