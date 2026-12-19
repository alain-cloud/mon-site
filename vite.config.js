import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react(), {
    name: 'portfolio-preview',
    apply: 'serve',
    async configureServer(server){
      const {world,contactAssets}=await import('./scripts/assets.mjs')
      server.middlewares.use(async(req,res,next)=>{
        const path=req.url.split('?')[0]
        if(path==='/world.svg'){
          res.setHeader('Content-Type','image/svg+xml')
          return res.end(world)
        }
        const match=path.match(/^\/(en|fr|es|ar)\/(qr\.svg|alaeddine-najjar\.vcf)$/)
        if(!match)return next()
        try {
          const {profile}=await server.ssrLoadModule('/src/profile.js')
          const {card,qr}=await contactAssets(profile(match[1]),'https://alaeddinenajjar.com/'+match[1]+'/')
          res.setHeader('Content-Type',path.endsWith('.svg')?'image/svg+xml':'text/vcard')
          res.end(path.endsWith('.svg')?qr:card)
        }catch(error){next(error)}
      })
    }
  }],
  base: "/",
})
