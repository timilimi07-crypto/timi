// Eigene Testbasis des Testers (unabhängig von pruefen.js). Liefert website/ samt _headers aus.
const http=require('http'),fs=require('fs'),path=require('path');
const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const W=process.env.KOGAN_WEB||path.resolve(__dirname,'../../../website');const BILDER=process.env.KOGAN_BILDER||fs.mkdtempSync(require('os').tmpdir()+'/kogan-');
const M={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',svg:'image/svg+xml',png:'image/png',webp:'image/webp',jpg:'image/jpeg',woff2:'font/woff2',txt:'text/plain'};
const H=(()=>{const o={};for(const z of fs.readFileSync(W+'/_headers','utf8').split('\n').slice(2)){if(/^\//.test(z))break;const i=z.indexOf(':');if(i>0)o[z.slice(0,i).trim()]=z.slice(i+1).trim();}return o;})();
const server=()=>new Promise(r=>{const s=http.createServer((q,a)=>{const u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(W,u),c=200;
 if(fs.existsSync(f)&&fs.statSync(f).isDirectory()){if(!u.endsWith('/')){a.writeHead(301,{Location:u+'/'});return a.end();}f=path.join(f,'index.html');}
 if(!fs.existsSync(f)){f=W+'/404.html';c=404;}
 a.writeHead(c,{...H,'Content-Type':M[f.split('.').pop()]||'application/octet-stream'});a.end(fs.readFileSync(f));}).listen(0,'127.0.0.1',()=>r({url:'http://127.0.0.1:'+s.address().port,zu:()=>{s.closeAllConnections();s.close();}}));});
const start=()=>chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const SEITEN=['/','/speisekarte/','/georgische-kueche/','/kontakt/','/impressum/','/datenschutz/','/gibt/es/nicht'];
const ohr=(p,log,url)=>{p.on('console',m=>['error','warning'].includes(m.type())&&log.push(m.type()+': '+m.text().slice(0,200)));p.on('pageerror',e=>log.push('JS: '+e.message));p.on('request',r=>{const u=r.url();if(!u.startsWith(url)&&!/^(data|blob|file):/.test(u))log.push('EXTERN: '+u);});p.on('response',r=>{if(r.status()>=400&&!/gibt\/es/.test(r.url()))log.push(r.status()+' '+r.url());});};
module.exports={W,server,start,SEITEN,ohr,B:BILDER+'/',warte:ms=>new Promise(r=>setTimeout(r,ms))};
