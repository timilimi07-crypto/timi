// Kleiner Testserver: liefert website/ aus und wendet _headers an wie Netlify (samt 404.html)
const http=require('http'),fs=require('fs'),path=require('path'),W=path.join(__dirname,'../../website');
const T={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.txt':'text/plain'};
function regeln(){const r=[];let a;try{for(const z of fs.readFileSync(W+'/_headers','utf8').split('\n')){if(!z.trim()||z.trim()[0]==='#')continue;if(!/^\s/.test(z))r.push(a={p:z.trim(),h:[]});else{const i=z.indexOf(':');a.h.push([z.slice(0,i).trim(),z.slice(i+1).trim()]);}}}catch(e){}return r;}
module.exports=(port=0)=>new Promise(ok=>{const R=regeln(),s=http.createServer((q,a)=>{let u=decodeURIComponent(q.url.split('?')[0]),f=path.join(W,u),c=200;if(u.endsWith('/'))f+='/index.html';if(!f.startsWith(W)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){f=W+'/404.html';c=404;}
 for(const r of R)if(new RegExp('^'+r.p.replace(/[.]/g,'\\.').replace(/\*/g,'.*')+'$').test(u))for(const[k,v]of r.h)a.setHeader(k,v);
 a.writeHead(c,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(a);});s.listen(port,'127.0.0.1',()=>ok({url:'http://127.0.0.1:'+s.address().port,zu:()=>{s.closeAllConnections&&s.closeAllConnections();s.close();}}));});
if(require.main===module)module.exports(8123).then(s=>console.log(s.url));
