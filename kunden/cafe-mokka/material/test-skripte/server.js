// Ausgabe (Screenshots, r1.json) landet in material/test-skripte/ausgabe/ – nie in website/, sonst wird sie beim Netlify-Drop mit veröffentlicht.
// Start: node material/test-skripte/server.js <pfad>/website 8731 ; axe für t6: npm i axe-core und NODE_PATH setzen.
// Mini-Netlify: statisch, _headers (/*) anwenden, 404.html mit Status 404
const http=require('http'),fs=require('fs'),path=require('path');
const root=process.argv[2], port=+process.argv[3];
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain'};
const hdr={};let cur=null;
for(const l of fs.readFileSync(path.join(root,'_headers'),'utf8').split('\n')){ if(/^\S/.test(l)&&!l.startsWith('#')){cur=l.trim();hdr[cur]={};} else if(cur&&l.includes(':')){const i=l.indexOf(':');hdr[cur][l.slice(0,i).trim()]=l.slice(i+1).trim();} }
http.createServer((q,r)=>{
  let u=decodeURIComponent(q.url.split('?')[0]); let f=path.join(root,u); 
  if(u.endsWith('/')) f=path.join(f,'index.html');
  let st=200; if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){ if(fs.existsSync(f)&&fs.existsSync(path.join(f,'index.html'))){r.writeHead(301,{Location:u+'/'});return r.end();} f=path.join(root,'404.html'); st=404; }
  const h={'Content-Type':types[path.extname(f)]||'application/octet-stream',...hdr['/*']};
  r.writeHead(st,h); fs.createReadStream(f).pipe(r);
}).listen(port,()=>console.log('up',port));
