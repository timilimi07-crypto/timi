# Import der von Tim ausgefüllten Tabelle -> naehrwerte/tabelle-tim.json + Prüfbericht
import sys, re, json, collections, openpyxl
src, outdir = sys.argv[1], sys.argv[2]
ws = openpyxl.load_workbook(src)['Nährwerte']
H = [c.value for c in ws[1]]
idx = {h:i for i,h in enumerate(H)}
CORE = [('Energie',None),('Fett','Fett g'),('davon gesättigte Fettsäuren','davon gesättigte Fettsäuren g'),('Kohlenhydrate','Kohlenhydrate g'),('davon Zucker','davon Zucker g'),('Ballaststoffe','Ballaststoffe g'),('Eiweiß','Eiweiß g'),('Salz','Salz g')]
HERST = ['weider.de','optimumnutrition.com','atlas-snacks.com','best-body-shop.de','vastsports.eu','gnlaboratories.com','callowfit.store','body-attack.de','nutrend.eu','nutrend.de','yavalabs.es','barebells.de','biotechusa.de','sinob.de','scitecnutrition.com']
TAKE_ORANGE = ('Exakte','Sorte Limette','Herstellerwerte','Angaben pro Portion','Werte laut eiweissdealer24','Teilwerte Himbeere','Teilwerte Barbecue','Teilwerte Vanille','Teilwerte Cookies','Teilwerte laut','Teilwerte (kJ')
def de(v):
    if v is None or str(v).strip()=='' : return None
    if isinstance(v,(int,float)):
        s = ('%g' % v).replace('.',',')
        return s
    return str(v).strip()
def num(v):
    try: return float(str(v).replace(',','.').replace('<','').strip())
    except: return None
rows=[]
for r in ws.iter_rows(min_row=2):
    v=[c.value for c in r]; color=r[idx['Bemerkung']].fill.fgColor.rgb
    rows.append(dict(v=v,farbe={'00E8F5E9':'gruen','00FFF3E0':'orange','00FFF7CC':'gelb'}.get(color,color)))
# identische Werte über Sorten eines Produkts erkennen (= keine sortengenauen Werte)
sig=collections.defaultdict(list)
for x in rows:
    v=x['v']; sig[(v[idx['handle']],v[idx['Bemerkung']] if x['farbe']=='orange' else '')].append(tuple(v[4:13]))
out={}; rep=collections.defaultdict(list)
for x in rows:
    v=x['v']; h=v[idx['handle']]; g=v[idx['Geschmack']]; b=v[idx['Bemerkung']] or ''; f=x['farbe']
    tag=f"{v[idx['Produkt']]} – {g}"
    if f=='gelb': rep['gelb (offen)'].append(tag); continue
    if f=='orange':
        if not b.startswith(TAKE_ORANGE): rep['orange: Referenz/Basis/unvollständige Wirkstoffe – nicht übernommen'].append(f"{tag}  [{b[:90]}]"); continue
        grp=sig[(h,b)]
        if len(grp)>1 and len(set(grp))==1: rep['orange: gleiche Werte für mehrere Sorten – nicht übernommen'].append(f"{tag}  [{b[:90]}]"); continue
    kj,kc=v[idx['Energie kJ']],v[idx['Energie kcal']]
    zeilen=[]
    if kj is not None or kc is not None:
        e=' / '.join(p for p in [f"{de(kj)} kJ" if kj is not None else None, f"{de(kc)} kcal" if kc is not None else None] if p)
        zeilen.append({'name':'Energie','pro100':e})
    for name,col in CORE[1:]:
        val=de(v[idx[col]])
        if val: zeilen.append({'name':name,'pro100':val+' g' if not val.endswith('g') else val, **({'einzug':True} if name.startswith('davon') else {})})
    core=len(zeilen)
    pflicht={'Energie','Fett','davon gesättigte Fettsäuren','Kohlenhydrate','davon Zucker','Eiweiß','Salz'}
    fehlt_pflicht=bool(pflicht-{z['name'] for z in zeilen}) or (kj is None or kc is None)
    hinweis=[]
    w=v[idx[[k for k in H if k.startswith('Weitere')][0]]]
    if w:
        for part in [p.strip() for p in str(w).split(';') if p.strip()]:
            m=re.match(r'^([^:]{2,40}):\s*(.{1,45})$',part)
            bal=lambda t:t.count('(')==t.count(')')
            if re.search(r'bitte|prüfen|Druckfehler|rechnerisch',part,re.I): continue
            if m and bal(m.group(1)) and bal(m.group(2)): zeilen.append({'name':m.group(1).strip(),'pro100':m.group(2).strip()})
            else: hinweis.append(part)
    if core<4 and len(zeilen)<3:
        rep['zu wenige Werte (unter 4 Pflichtangaben) – nicht übernommen'].append(f"{tag}  [{b[:90]}]"); continue
    # Plausibilität
    warn=[]
    if kj and kc and abs(num(kj)-num(kc)*4.184)>max(25,0.04*num(kj)): warn.append(f"kJ/kcal passen nicht ({kj}/{kc})")
    F,S,K,Z,E,SA,BS=[num(v[idx[c]]) for c in ['Fett g','davon gesättigte Fettsäuren g','Kohlenhydrate g','davon Zucker g','Eiweiß g','Salz g','Ballaststoffe g']]
    if F is not None and S is not None and S>F+0.05: warn.append('ges. FS > Fett')
    if K is not None and Z is not None and Z>K+0.05: warn.append('Zucker > KH')
    if str(v[idx['Bezug']]).startswith('100') and sum(x or 0 for x in [F,K,E,SA,BS])>101: warn.append('Summe > 100 g')
    if kc and all(x is not None for x in [F,K,E]) and str(v[idx['Bezug']]).startswith('100 g'):
        calc=F*9+K*4+E*4+(BS or 0)*2
        if abs(calc-num(kc))>max(30,0.12*num(kc)): warn.append(f"kcal {kc} vs. berechnet {calc:.0f}")
    if warn: rep['Plausibilität – NICHT übernommen, bitte prüfen'].append(f"{tag}: {', '.join(warn)}"); continue
    if fehlt_pflicht: hinweis.append('Unvollständig – fehlende Angaben siehe Verpackung')
    port=de(v[idx['Portion (g)']])
    if port and not str(v[idx['Bezug']]).lower().startswith('1 portion'): hinweis.insert(0,f"Portionsgröße: {port} {'ml' if 'ml' in str(v[idx['Bezug']]) else 'g'}")
    q=str(v[idx['Quelle (Link oder „Etikett“)']] or '').strip()
    host=re.sub(r'^https?://([^/]+).*',r'\1',q)
    herst = any(host.endswith(d) for d in HERST) or (h.startswith(('classic-','eiweissdealer24-')) and 'eiweissdealer24.de' in host) or q.lower()=='etikett'
    d={'bezug':str(v[idx['Bezug']] or '100 g'),'zeilen':zeilen,'quelle':q if q.startswith('https') else '','stand':'2026-12-24'}
    if not herst: d['quelle_typ']='haendler'
    if hinweis: d['hinweis']=' · '.join(hinweis)
    out.setdefault(h,{})[g]=d
    rep[f"übernommen ({f})"].append(tag)
json.dump(out,open(outdir+'/tabelle-tim.json','w'),ensure_ascii=False,indent=1)
with open(outdir+'/tabelle-tim-bericht.md','w') as fh:
    fh.write('# Import Tabelle von Tim (24.12.2026)\n\n')
    for k in sorted(rep): fh.write(f"## {k}: {len(rep[k])}\n"+''.join(f"- {t}\n" for t in rep[k])+'\n')
for k in sorted(rep): print(k, len(rep[k]))
# Nachkorrekturen (Einzelfälle aus der Prüfung)
d=json.load(open(outdir+'/tabelle-tim.json'))
for h in d:
    for g in d[h]:
        for z in d[h][g]['zeilen']:
            if z['name'].startswith('davon '): z['einzug']=True
v=d.get('best-body-vital-drink-zerop',{}).get('Cola Orange')
if v:
    v['zeilen']=[z for z in v['zeilen'] if not z['name'].startswith('Konzentrat')]+[{'name':'Vitamin B1','pro100':'6,6 mg'},{'name':'Vitamin B6','pro100':'8,4 mg'},{'name':'Niacin','pro100':'96 mg'}]
    v['hinweis']='Werte pro 100 ml Konzentrat · Portion: 5 ml Konzentrat auf 400 ml Wasser'
v=d.get('nano-supps-epic-juice',{}).get('Mojito')
if v: v['zeilen']=[z for z in v['zeilen'] if not z['name'].startswith('Pro 100 g laut')]
json.dump(d,open(outdir+'/tabelle-tim.json','w'),ensure_ascii=False,indent=1)
# Polyole direkt unter "davon Zucker" einsortieren
d=json.load(open(outdir+'/tabelle-tim.json'))
for h in d:
    for g in d[h]:
        zs=d[h][g]['zeilen']; pol=[z for z in zs if 'Polyole' in z['name']]
        if pol:
            zs=[z for z in zs if 'Polyole' not in z['name']]
            i=next((k+1 for k,z in enumerate(zs) if z['name']=='davon Zucker'),len(zs))
            d[h][g]['zeilen']=zs[:i]+pol+zs[i:]
json.dump(d,open(outdir+'/tabelle-tim.json','w'),ensure_ascii=False,indent=1)
