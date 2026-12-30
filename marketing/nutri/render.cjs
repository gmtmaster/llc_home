// Run from site root with NODE_PATH pointing to the marketing site's node_modules.
const { chromium } = require('playwright')
const sharp = require('sharp')
const fs = require('node:fs')
const root = process.env.NUTRI_ROOT || '../../nutrition-intelligence'
const source = name => 'data:image/png;base64,' + fs.readFileSync(root + '/' + (name.startsWith('widgets/') ? 'docs' : 'website') + '/captures/' + name + '.png','base64')
async function render(){
 const browser = await chromium.launch({executablePath:process.env.CHROME})
 const page = await browser.newPage({deviceScaleFactor:2})
 const sites = []
 for(const [width,height,path] of [[1440,960,'/'],[390,844,'/founders']]){
   await page.setViewportSize({width,height})
   await page.goto('http://127.0.0.1:3457'+path)
   await page.waitForTimeout(3000)
   await page.addStyleTag({content:'nextjs-portal{display:none!important}'})
   const heading = await page.locator('h1').first().innerText(); if (!heading || heading.includes('isn’t here')) throw Error('Check campaign route'); console.log(heading)
   sites.push('data:image/png;base64,'+(await page.screenshot()).toString('base64'))
 }
 const scenes = {
   hero:['today-dark'],
   ecosystem:['composer-type','today-dark','trends-dark'],
   widgets:['widgets/calories-remaining-dark','widgets/daily-overview-dark','widgets/daily-dashboard-dark'],
   appearance:['today','today-dark'],
   website:sites,
   health:['energy-balance','activity-today']
 }
 for(const [ratio,w,h] of [['16x9',1280,720],['4x5',864,1080],['9x16',720,1280],['1x1',960,960]]){
   await page.setViewportSize({width:w,height:h})
   for(const [scene,files] of Object.entries(scenes)){
     if(process.env.SCENE && scene!==process.env.SCENE) continue
     const tall=h>w, unit=Math.min(w,h)
     function device(i,x,y,width,angle,kind='phone'){
       const src=scene==='website'?files[i]:source(files[i])
       return `<img class="${kind}" src="${src}" style="left:${x}%;top:${y}%;width:${width}px;transform:translate(-50%,-50%) rotate(${angle}deg)">`
     }
     let art
     if(scene==='widgets'){
       const size=Math.min(w*.42,h*.49)
       art=tall?device(0,24,23,size*.76,-9,'tile')+device(1,50,49,w*.8,4,'tile')+device(2,62,76,w*.52,-6,'tile'):
       device(0,19,38,size*.69,-9,'tile')+device(1,33,69,w*.43,4,'tile')+device(2,73,46,size,6,'tile')
     }else if(scene==='website'){
       art=device(0,46,tall?34:48,Math.min(w*.82,h*1.24),-4,'desktop')+device(1,76,tall?68:56,Math.min(w*.36,h*.34),6)
     }else if(scene==='ecosystem'){
       const size=Math.min(w*.31,h*.37)
       art=device(0,20,tall?32:52,size,-9)+device(2,80,tall?68:52,size,9)+device(1,50,50,size*1.1,0)
     }else if(files.length===2){
       const size=Math.min(w*.42,h*.38)
       art=device(0,27,tall?37:47,size,-5)+device(1,73,tall?63:53,size,5)
     }else art=device(0,50,50,Math.min(unit*.4,h*.39)*(tall?1.55:1),-10)
     await page.setContent(`<style>
       body{background:radial-gradient(ellipse at 63% 38%,#147d6b88,transparent 50%),radial-gradient(ellipse at 28% 80%,#35246799,transparent 45%),#040708}
       body:before{content:'';position:absolute;inset:24% -30%;border-radius:50%;border-bottom:2px solid #68ffdb;transform:rotate(-27deg);filter:blur(2px);box-shadow:0 14px 46px #38ffd950,inset 0 -12px 45px #44ffd623}
       img{position:absolute;border-radius:14% / 6.5%;box-shadow:0 0 0 4px #070809,0 0 0 6px #687576,4px 3px 0 6px #252527,0 36px 55px #000c,-7px -6px 26px #65ffdb44}
       .tile{border-radius:0;box-shadow:none;filter:drop-shadow(0 24px 20px #0009)}
       .desktop{border-radius:12px}
     </style>${art}`)
     const png=await page.screenshot()
     const dir=__dirname+'/'+ratio
     fs.mkdirSync(dir,{recursive:true})
     fs.writeFileSync(dir+'/'+scene+'.png',png)
     await sharp(png).resize(w).webp({quality:89}).toFile(dir+'/'+scene+'.webp')
     if(ratio==='16x9')fs.copyFileSync(dir+'/'+scene+'.webp','public/projects/nutri/'+scene+'.webp')
   }
 }
 await browser.close()
}
render().catch(error=>{console.error(error);process.exit(1)})
