const {chromium}=require('playwright');const fs=require('fs');const dir='/home/user/timi/kunden/eiweissdealer24/screenshots/';
(async()=>{for(const w of ['390','1280']){const files=fs.readdirSync(dir).filter(f=>f.startsWith('nw-einheit-gold-')&&f.endsWith('-'+w+'.png')).sort();
const html='<body style="margin:0;background:#222;display:flex;flex-wrap:wrap;gap:12px;padding:12px;align-items:flex-start;font:12px sans-serif;color:#ccc">'+files.map(f=>`<div><div>${f.replace('nw-einheit-gold-','').replace('-'+w+'.png','')}</div><img src="file://${dir+f}" style="width:360px"></div>`).join('')+'</body>';
fs.writeFileSync('/tmp/claude-0/s/705758326057/scratchpad/nw-einheit/sheet.html',html);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1532,height:800}});await p.goto('file:///tmp/claude-0/s/705758326057/scratchpad/nw-einheit/sheet.html');await p.waitForTimeout(800);
await p.screenshot({path:dir+'nw-einheit-kontaktbogen-'+w+'.png',fullPage:true});await b.close();}})();
