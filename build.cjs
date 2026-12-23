const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
let data={}
for(let id of ['bark_brown_02','forest_floor','moss_wood']){
 for(let k of ['diff','nor_gl'])data[id+'_'+k]=fs.readFileSync(id+'_'+k+'.webp').toString('base64')
}
for(let id of ['fern_02','shrub_03','rock_moss_set_02']){
 data[id]=JSON.parse(read(id+'.gltf'));data[id+'_bin']=fs.readFileSync(id+'.bin').toString('base64')
 for(let k of ['diff','nor_gl'])data[id+'_'+k]=fs.readFileSync(id+'_'+k+'_1k.webp').toString('base64')
 if(fs.existsSync(id+'_alpha.png'))data[id+'_alpha']=fs.readFileSync(id+'_alpha.png').toString('base64')
}
for(let id of ['gravelly_sand','rock_face_03'])for(let k of ['diff','nor_gl'])data[id+'_'+k]=fs.readFileSync(id+(k==='diff'?'Diffuse':k)+'.webp').toString('base64')

let js=require('esbuild').buildSync({stdin:{contents:['helpers','forest','hero','water','grove','sahara','detailing','rail','river','falls','play','rapids','race','game'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n'),resolveDir:process.cwd()},bundle:true,write:false,minify:true}).outputFiles[0].text
fs.writeFileSync('index.html',fs.readFileSync('shell.html','utf8').replace('LICENSE',fs.readFileSync('Three-LICENSE.txt','utf8')).replace('/*CODE*/',()=>js.replace('"__DATA__"',()=>JSON.stringify(data)).replace('__MUSIC__',fs.existsSync('music.mp3')?'data:audio/mpeg;base64,'+fs.readFileSync('music.mp3').toString('base64'):'').replaceAll('</script','<\\/script')))
