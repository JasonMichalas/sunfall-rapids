const {chromium}=require('playwright-core')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-gpu','--use-angle=d3d11']})
try{
for(let mobile of [false,true]){
let p=await b.newPage({viewport:{width:864,height:486},hasTouch:mobile,isMobile:mobile})
p.setDefaultTimeout(90000)
p.on('pageerror',m=>console.log('ERROR',m));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(-800))})
await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href,{timeout:120000})
await p.waitForFunction(()=>window.state&&document.querySelector('#hint').textContent.includes('launch'))
const get=async()=>console.log(await p.evaluate(()=>state()))
if(mobile){
 await p.touchscreen.tap(420,231);await p.waitForFunction(()=>state().d>-104)
 await p.tap('button[data-code=KeyP]');await get()
 await p.tap('button[data-code=KeyP]');await p.tap('button[data-code=Space]');await get()
}else{
await p.keyboard.press('Enter');await p.waitForFunction(()=>state().d>-104)
await p.keyboard.down('d');await p.waitForFunction(()=>state().x>.35);await p.keyboard.up('d')
await p.keyboard.press('Space');await p.waitForFunction(()=>state().jump>0);await get()
await p.keyboard.press('q');await p.keyboard.press('c');await p.keyboard.press('p');await get()
await p.keyboard.press('p');await p.keyboard.down('a');await p.waitForFunction(()=>state().dead>0);await get()
await p.keyboard.up('a');await p.waitForFunction(()=>!state().dead);await get()
await p.keyboard.press('r');await get()
}
await p.close()
}
}finally{await b.close()}
})()
