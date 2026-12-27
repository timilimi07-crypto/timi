// Rendert die fünf Filmbilder als Standbilder ("Platten"), Licht genau in der Mitte. breit: 4,1 x 2,5 Einheiten, hoch: 2,4 x 2,9
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const srv=require('../test-skripte/server.js'),aus=process.argv[2];
(async()=>{const s=await srv(),b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage();
fs.writeFileSync(path.join(__dirname,'../../website/_platte.html'),'<!doctype html><canvas></canvas><script src="js/film.js"></script>');
await p.goto(s.url+'/_platte.html');
for(const[n,W,H,u,hk]of[['breit',1804,1100,440,false],['hoch',816,986,340,true]])for(let i=0;i<5;i++){
 const d=await p.evaluate(async([W,H,u,hk,i])=>{const c=document.createElement('canvas');const f=await Film(c,'/',[0,1,2,3,4]);for(const k of[1,2,3,4])await f.lade(k);f.groesse(W,H,1);f.zeichne({t:i,rahmen:()=>({x:W/2,y:H/2,u}),zeit:1,ab:[1,0,.5,0],hochkant:hk});const r=c.toDataURL('image/png');f.gl.getExtension('WEBGL_lose_context').loseContext();return r;},[W,H,u,hk,i]);
 fs.writeFileSync(`${aus}/${n}-${i}.png`,Buffer.from(d.split(',')[1],'base64'));}
fs.unlinkSync(path.join(__dirname,'../../website/_platte.html'));await b.close();s.zu();})();
