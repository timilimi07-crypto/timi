const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2048,height:1280}});fs.mkdirSync('png',{recursive:true});
for(const f of fs.readdirSync('svg')){await p.setContent('<body style="margin:0;background:#000">'+fs.readFileSync('svg/'+f,'utf8'));await p.screenshot({path:'png/'+f.replace('.svg','.png')})}
await b.close()})()
