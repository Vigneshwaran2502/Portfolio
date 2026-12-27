import profiles from './api/profiles.js'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createContact } from './api/contact.js'

export default defineConfig(({mode})=>{
  const { SITE_URL } = loadEnv(mode,'.','SITE_URL')
  const origin = SITE_URL ? new URL(SITE_URL).origin : ''
  if (origin && !origin.startsWith('https://')) throw Error('SITE_URL needs an HTTPS origin')
  const seo = {
    name:'portfolio-seo',
    transformIndexHtml(html){
      if (!origin) return html
      return html.replaceAll('content="/portfolio-preview.png"', 'content="'+origin+'/portfolio-preview.png"')
        .replace('</head>', '<link rel="canonical" href="'+origin+'/" /><meta property="og:url" content="'+origin+'/" /></head>')
    },
    generateBundle(){
      const emit = (fileName,source)=>this.emitFile({type:'asset',fileName,source})
      emit('robots.txt','User-agent: *\nAllow: /\n'+(origin?'Sitemap: '+origin+'/sitemap.xml\n':''))
      if(origin) emit('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+origin+'/</loc></url></urlset>')
    }
  }
  const handler = createContact(loadEnv(mode,'.',['RESEND_API_KEY','CONTACT_FROM','TURNSTILE_','UPSTASH_REDIS_REST_','SITE_URL']))
  function setup(server){
    // The development Turnstile widget authorizes localhost only.
    server.middlewares.use((req,res,next)=>{
      const local = /^127\.0\.0\.1(:\d+)?$/.exec(req.headers.host || '')
      if (!local || req.method !== 'GET' || !req.headers.accept?.includes('text/html')) return next()
      const protocol = req.socket.encrypted ? 'https' : 'http'
      res.writeHead(302,{Location:protocol+'://localhost'+(local[1]||'')+req.url})
      res.end()
    })
    server.middlewares.use('/api/contact', handler)
    server.middlewares.use('/api/profiles', profiles)
  }
  return {plugins:[seo,react(),tailwindcss(),{name:'portfolio-contact',configureServer:setup,configurePreviewServer:setup}]}
})
