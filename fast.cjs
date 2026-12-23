const fs=require('fs'),http=require('http'),{chromium}=require('playwright-core')
const start=Date.now(),first=+process.argv[2],end=+process.argv[3],file='native'+first+'.h264';fs.writeFileSync(file,'');const check=process.argv.includes('check')
const server=http.createServer(async(req,res)=>{
 if(req.url=='/?master')return res.writeHead(200,{'Content-Type':'text/html'}).end(fs.readFileSync('index.html'))
 if(req.method!=='POST')return res.writeHead(404).end()
 let parts=[];for await(let c of req)parts.push(c)
 fs.appendFileSync(file,Buffer.concat(parts));console.log(req.url,Date.now()-start);res.end('ok')
})
server.listen(0,'127.0.0.1',async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-gpu','--use-angle=d3d11','--disable-renderer-backgrounding']})
try{
let p=await b.newPage({viewport:{width:1280,height:720}})
p.on('console',m=>console.log(m.text()));p.on('pageerror',console.error)
await p.goto('http://127.0.0.1:'+server.address().port+"/?master",{timeout:120000})
await p.evaluate(()=>window.ready);let log=await p.evaluate(([a,b])=>window.ultra(a,b),[first,end])
fs.writeFileSync('log.json',JSON.stringify(log));console.log(log.d,log.events.filter(e=>e[1]===3))
}finally{server.close();await Promise.race([b.close(),new Promise(a=>setTimeout(a,2500))])}
})





