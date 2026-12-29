import fs from 'node:fs/promises'
const origin="https://br-silent-meadow-bhcxhgdx-milandental.compute.c-10.eu-central-1.aws.neon.tech/"
await fs.mkdir("dist",{recursive:true})
const queue=["index.html","privacy.html","reception.html","milan.css","style.css","milan.js","app.js","guide.js","lucide.min.js","topics.webp","smile.webp","glass.webp","care.webp","title.woff2","body.woff2"]
for(const name of queue){
 const r=await fetch(origin+name,{signal:AbortSignal.timeout(45000)})
 if(!r.ok)throw Error(name+" "+r.status)
 let data=Buffer.from(await r.arrayBuffer())
 if(name.endsWith(".html")||name.endsWith(".js")&&name!=="lucide.min.js"){
 let text=data.toString()
 text=text.replace(/fetch\((["'])\/(slots|ask|visit|staff)/g,'fetch($1'+origin+'$2')
 data=Buffer.from(text)
 }
 await fs.writeFile("dist/"+name,data)
}
const guide=await fs.readFile("dist/guide.js","utf8")
const names=Array.from(guide.matchAll(/^\["([^"]+)","/gm),m=>m[1])
if(names.length!==27)throw Error("Check treatment directory")
const page=await fetch(origin+"treatment.html")
if(!page.ok)throw Error("Treatment template missing")
const html=await page.text()
for(const title of names)await fs.writeFile("dist/care-"+title.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".html",html.replace(/<title>[^<]+<\/title\s*>/,"<title>"+title+" | Milan Dental</title>"))

