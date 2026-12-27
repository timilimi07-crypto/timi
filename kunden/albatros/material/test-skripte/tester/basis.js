// Eigene Testbasis des Testers: Server mit _headers, Browser, Hilfen. Nutzung: const {start}=require('./basis')
const http=require('http'),fs=require('fs'),path=require('path');
const {chromium,devices}=require('/opt/node22/lib/node_modules/playwright');
const W=process.env.ZIEL||path.join(__dirname,'../../../website');
const T={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',woff2:'font/woff2',svg:'image/svg+xml',webp:'image/webp',jpg:'image/jpeg',txt:'text/plain'};
const kopf=Object.fromEntries(fs.readFileSync(W+'/_headers','utf8').split('\n\n')[0].split('\n').slice(1).filter(Boolean).map(z=>{const i=z.indexOf(':');return[z.slice(0,i).trim(),z.slice(i+1).trim()]}));
const BILD=process.env.BILD||require('os').tmpdir()+'/albatros-test';fs.mkdirSync(BILD,{recursive:true});
exports.start=async(gl=true)=>{
 const s=http.createServer((q,a)=>{let p=decodeURIComponent(q.url.split('?')[0]),f=path.join(W,p),c=200;if(p.endsWith('/'))f+='index.html';if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){f=W+'/404.html';c=404}for(const k in kopf)a.setHeader(k,kopf[k]);a.setHeader('Content-Type',T[f.split('.').pop()]||'application/octet-stream');a.writeHead(c);a.end(fs.readFileSync(f))});
 await new Promise(r=>s.listen(0,r));const U='http://localhost:'+s.address().port;
 const b=await chromium.launch({args:gl?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']:['--disable-gpu','--disable-webgl','--disable-3d-apis','--disable-software-rasterizer']});
 const seite=async(w,h,o={})=>{const {zeit,...r}=o;const c=await b.newContext({viewport:{width:w,height:h},locale:'de-DE',...r});const p=await c.newPage();p.log=[];p.ext=[];p.on('console',m=>['error','warning'].includes(m.type())&&!/GPU stall|GL Driver/.test(m.text())&&p.log.push(m.text().slice(0,200)));p.on('pageerror',e=>p.log.push('PAGEERROR '+e.message));p.on('request',r=>{if(!r.url().startsWith(U)&&!/^(data|blob):/.test(r.url()))p.ext.push(r.url())});if(zeit)await p.clock.setFixedTime(new Date(zeit));return p};
 return{U,b,seite,BILD,W,ende:async()=>{await b.close();s.close();process.exit(0)}}};
