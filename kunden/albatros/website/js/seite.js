(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const K = Object.assign({ anfrageModus: 'demo', mail: 'albatros@golf-warnemuende.de', telefon: '0381 700 799 49' }, window.ALBATROS);
  const demo = K.anfrageModus !== 'mailto';

  /* Per Doppelklick geöffnet: Ordner-Links brauchen dort index.html */
  const lokal = u => location.protocol !== 'file:' ? u : u.replace(/^(\.\/|(?:\.\.\/)*(?:[a-z]+\/)?)(?=$|[?#])/, m => m + 'index.html');
  if (location.protocol === 'file:') $$('a[href]').forEach(a => { const h = a.getAttribute('href'); if (!/^(#|[a-z]+:)/.test(h)) a.setAttribute('href', lokal(h)); });

  /* ---------- Deutsche Zeit und Feiertage ---------- */
  function berlin(d = new Date()) {
    const q = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
    return { tag: `${q.year}-${q.month}-${q.day}`, min: +q.hour * 60 + +q.minute };
  }
  const plus = (tag, n) => { const d = new Date(tag + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const wtag = tag => new Date(tag + 'T12:00:00Z').getUTCDay();
  function ostern(j) { const a = j % 19, b = j / 100 | 0, c = j % 100, d = (19 * a + b - (b >> 2) - ((b - ((b + 8) / 25 | 0) + 1) / 3 | 0) + 15) % 30, e = (32 + 2 * (b % 4) + 2 * (c >> 2) - d - c % 4) % 7, f = d + e - 7 * ((a + 11 * d + 22 * e) / 451 | 0) + 114; return `${j}-${String(f / 31 | 0).padStart(2, '0')}-${String(f % 31 + 1).padStart(2, '0')}`; }
  /* 'jahreswechsel' (24.12. bis 1.1.), 'feiertag' (Mecklenburg-Vorpommern, dazu Oster- und Pfingstsonntag) oder '' */
  function besonders(tag) {
    const md = tag.slice(5), o = ostern(+tag.slice(0, 4));
    if (md >= '12-24' || md === '01-01') return 'jahreswechsel';
    return ['03-08', '05-01', '10-03', '10-31'].includes(md) || [-2, 0, 1, 39, 49, 50].some(n => plus(o, n) === tag) ? 'feiertag' : '';
  }
  const auf = tag => wtag(tag) !== 1 && wtag(tag) !== 2;
  function status() {
    const { tag, min } = berlin(), ruf = { jahreswechsel: 'Rund um Weihnachten und Neujahr: Ruft bitte kurz an, ob wir geöffnet haben.', feiertag: 'Heute ist Feiertag. Ruft bitte kurz an, ob wir geöffnet haben.' };
    const b = besonders(tag);
    if (b && !(b === 'feiertag' && min >= 1200)) return [ruf[b], 'frage'];
    if (auf(tag) && min < 720) return ['Heute ab 12 Uhr für Euch da', ''];
    if (auf(tag) && min < 1170) return ['Jetzt geöffnet, warme Küche bis 19:30 Uhr', 'auf'];
    if (auf(tag) && min < 1200) return ['Noch bis 20 Uhr geöffnet, die Küche hat schon Feierabend', 'auf'];
    let n = plus(tag, 1); while (!auf(n)) n = plus(n, 1);
    const bn = besonders(n); if (bn) return [bn === 'feiertag' ? 'Rund um den Feiertag: Ruft bitte kurz an, wann wir wieder geöffnet haben.' : ruf[bn], 'frage'];
    return [n === plus(tag, 1) ? 'Morgen ab 12 Uhr wieder für Euch da' : 'Am Mittwoch ab 12 Uhr wieder für Euch da', ''];
  }
  const st = $('.status'), uhr = $('#uhr');
  function zeitUpdate() {
    if (st) { const [t, k] = status(); st.className = 'status ' + k; const s = $('span', st); if (s.textContent !== t) s.textContent = t; }
    if (uhr) { const { min } = berlin(), h = String(min / 60 | 0).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0'); $('#std').setAttribute('transform', `rotate(${min / 2 % 360} 100 100)`); $('#min').setAttribute('transform', `rotate(${min % 60 * 6} 100 100)`); uhr.setAttribute('aria-label', `Tellerförmige Uhr, in Warnemünde ist es ${h} Uhr. Der grüne Rand zeigt die Zeit von 12 bis 20 Uhr.`); }
  }
  if (st || uhr) { zeitUpdate(); setInterval(zeitUpdate, 15e3); }

  /* Kopfzeile kann umbrechen (große Schrift): Höhe an das CSS geben */
  const kopf = $('.kopf'), kopfMass = () => document.documentElement.style.setProperty('--kopf', kopf.offsetHeight + 'px'); kopfMass(); if ('ResizeObserver' in window) new ResizeObserver(kopfMass).observe(kopf);
  const held = $('.held'); if (held && 'ResizeObserver' in window) new ResizeObserver(() => held.classList.toggle('hoch', held.offsetHeight > $('.szene').offsetHeight + 4)).observe(held);

  /* ---------- Tischplaner ---------- */
  const q = new URLSearchParams(location.search), f = $('#scorekarte'), reg = $('#gaeste'), stage = $('#buehne'), fest = stage && stage.dataset.szene === 'fest';
  const anl = ['Hochzeit', 'Geburtstag', 'Jubiläum', 'Firmenfeier', 'Einfach so'].includes(q.get('anlass')) ? q.get('anlass') : '';
  const plan = window.__plan = { n: Math.min(100, Math.max(2, parseInt(q.get('gaeste')) || (reg ? +reg.value : 24))), form: q.get('form') === 'rund' || q.get('form') === 'lang' ? q.get('form') : fest ? 'lang' : 'rund', anlass: anl };
  let sag, eigen = 0, statt = 0;   // eigen: selbst in die Scorekarte getippte Gästezahl, statt: vom Regler ersetzte
  const ganz = v => Number.isInteger(+v) && +v > 0 ? +v : 0;
  const wieViele = () => f && f.art.value === 'feier' && ganz(f.personen.value) || plan.n;
  function zeig() {
    if (!reg) return;
    reg.value = plan.n; $('#zahl').textContent = plan.n; reg.style.setProperty('--w', (plan.n - 2) / 98 * 100 + '%');
    const w = $('#weiter'), nw = wieViele(); w.textContent = nw === 1 ? 'Weiter mit 1 Gast' : `Weiter mit ${nw} Gästen`;
    if (w.href) w.href = lokal('feiern/?' + new URLSearchParams({ gaeste: nw, form: plan.form, ...(plan.anlass && { anlass: plan.anlass }) }) + '#anfrage');
    const m = statt ? `Die Scorekarte steht jetzt auf ${plan.n} Personen statt auf ${statt}.${plan.n === 100 ? ' Seid Ihr mehr? Dann tragt die Zahl dort wieder ein.' : ''}` : plan.n === 100 ? 'Ihr seid noch mehr? Schreibt die Zahl in die Scorekarte, dann sprechen wir darüber.' : ''; if ($('#mehr').textContent !== m) $('#mehr').textContent = m;
    if (window.Festwiese) window.Festwiese.set(plan.n, plan.form, plan.anlass); plan2d();
    clearTimeout(sag); sag = setTimeout(() => $('#ansage').textContent = `${plan.n} Gäste, ${plan.form === 'rund' ? 'Runde Tische' : 'Lange Tafel'}`, 600);
  }
  /* Nur Regler, Plus und Minus ändern die Personenzahl der Karte. Eine selbst getippte Zahl wird nie still ersetzt. */
  const zahl = v => {
    const neu = Math.min(100, Math.max(2, Math.round(v) || 2)); if (neu === plan.n) return zeig(); plan.n = neu;
    if (f && f.art.value === 'feier') { if (eigen) { statt = eigen; eigen = 0; } f.personen.value = neu; pruef(f.personen); vieleHinweis(); }
    zeig();
  };
  const vieleHinweis = () => { const n = ganz(f.personen.value), h = $('#personen-h'), s = n >= 1000 ? `Wirklich ${n.toLocaleString('de-DE')} Personen? Prüft die Zahl bitte noch einmal.` : ''; if (h.textContent !== s) h.textContent = s; };
  /* Aufsicht als einfache Zeichnung, falls 3D nicht läuft */
  function plan2d() {
    const s = $('#plan2d'); if (!s || !document.documentElement.classList.contains('kein-gl')) return;
    const { n, form } = plan, T = [], P = []; let W, H;
    if (form === 'rund') { const nT = Math.ceil(n / 8), c = Math.ceil(Math.sqrt(nT * 1.3)), r = Math.ceil(nT / c); let rest = n; W = c * 64; H = r * 64; for (let i = 0; i < nT; i++) { const x = (i % c) * 64 + 32 + (i >= (r - 1) * c ? (c * r - nT) * 32 : 0), y = (i / c | 0) * 64 + 32, m = Math.ceil(rest / (nT - i)); rest -= m; T.push(`<circle cx="${x}" cy="${y}" r="17"/>`); for (let k = 0; k < m; k++) P.push([x + Math.cos(k / m * 6.283) * 25, y + Math.sin(k / m * 6.283) * 25]); } }
    else { const nT = Math.ceil(n / 24); let rest = n; W = 190; H = nT * 58; for (let i = 0; i < nT; i++) { const m = Math.ceil(rest / (nT - i)), h = Math.ceil(m / 2), y = i * 58 + 29; rest -= m; T.push(`<rect x="${95 - h * 7.5}" y="${y - 10}" width="${h * 15}" height="20" rx="3"/>`); for (let k = 0; k < m; k++) P.push([95 + ((k >> 1) - (h - 1) / 2) * 15, y + (k % 2 ? 18 : -18)]); } }
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = `<g fill="#ffd02e" stroke="#e8890c" stroke-width="2">${T.join('')}</g><g fill="#fff" stroke="#0b3a2b">${P.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="6.500"/>`).join('')}</g>`;
  }
  addEventListener('ohne3d', () => { plan2d(); const s = $('#stand'); if (s) s.textContent = 'Die Minigolfbahn läuft auf diesem Gerät leider nicht. Reservieren geht trotzdem.'; });

  /* ---------- Scorekarte ---------- */
  const gueltig = el => {
    const v = el.value.trim(); if (!v || !el.checkValidity()) return false;
    if (el.name === 'kontakt') return /\S+@\S+\.\S+/.test(v) || v.replace(/\D/g, '').length >= 5;
    if (el.name === 'datum') return v >= berlin().tag;
    if (el.name === 'zeit') { const b = berlin(); return !(f.datum.value === b.tag && +v.slice(0, 2) * 60 + +v.slice(3) <= b.min); }
    return true;
  };
  function pruef(el) { const z = el.closest('.zeile'), ok = gueltig(el); z.classList.toggle('voll', ok); if (ok) { z.classList.remove('falsch'); el.removeAttribute('aria-invalid'); } return ok; }
  const zeitFehler = () => { const v = f.zeit.value; $('#zeit-f').textContent = v && f.zeit.checkValidity() ? 'Diese Uhrzeit ist heute schon vorbei.' : 'Bitte eine Zeit zwischen 12 und 19:30 Uhr.'; };
  function hinweisDatum() {
    const t = f.datum.value, h = $('#datum-h'); let s = '';
    if (t && t >= berlin().tag && t.length === 10) { if (f.art.value === 'tisch' && !auf(t)) s = 'Wir haben Mi–So geöffnet. Wählt bitte einen dieser Tage oder ruft uns an.'; else if (besonders(t)) s = `An diesem Tag ruft uns bitte vorher an: ${K.telefon}`; }
    if (h.textContent !== s) h.textContent = s;
  }
  function modus(m) {
    f.art.value = m; const feier = m === 'feier'; if (!feier) statt = 0;
    $('#z-anlass').hidden = !feier; $('#z-zeit').hidden = feier;
    const zd = $('#z-datum'); zd.classList.toggle('links', !feier); zd.classList.toggle('rechts', feier); $('i', zd).textContent = feier ? 2 : 1; f.anlass.disabled = !feier; f.zeit.disabled = feier; f.zeit.required = !feier;
    $('#senden').textContent = feier ? 'Feier anfragen' : 'Tisch anfragen';
    if (reg && feier && !f.personen.value) f.personen.value = plan.n; else if (reg && !feier && !eigen && +f.personen.value === plan.n) f.personen.value = '';
    if (feier && eigen > 1) plan.n = Math.min(100, eigen);
    pruef(f.personen); hinweisDatum(); $('#fertig').hidden = true;
  }
  const grundtext = demo ? 'Demo: Hier seht Ihr Eure fertige Nachricht. Gesendet wird nichts.' : 'Die Anfrage öffnet sich als fertige E-Mail. Verbindlich wird sie erst mit unserer Zusage.';
  function nachricht() {
    const feier = f.art.value === 'feier', dat = f.datum.value.split('-').reverse().join('.'), n = +f.personen.value, w = n === 1 ? 'ich möchte' : 'wir möchten', uns = n === 1 ? 'mir' : 'uns', wer = f.wer.value.trim(), kon = f.kontakt.value.trim();
    return feier
      ? [`Feier-Anfrage: ${f.anlass.value} am ${dat}`, `Hallo Janett, Maria und Fabi,\n\n${w} gern bei Euch feiern.\n\nAnlass: ${f.anlass.value}\nPersonen: ${n}\nDatum: ${dat}\nWo: ${f.ort.value}\n\nGeht das bei Euch? Dann meldet Euch bitte bei ${uns}.\nErreichbar unter: ${kon}\n\nViele Grüße\n${wer}`]
      : [`Tisch-Anfrage am ${dat} um ${f.zeit.value} Uhr`, `Hallo Janett, Maria und Fabi,\n\n${w} gern einen Tisch reservieren.\n\nDatum: ${dat}\nUhrzeit: ${f.zeit.value} Uhr\nPersonen: ${n}\nWo: ${f.ort.value}\n\nHabt Ihr da noch Platz? Dann meldet Euch bitte bei ${uns}.\nErreichbar unter: ${kon}\n\nViele Grüße\n${wer}`];
  }
  if (f) {
    let gefragt = 0; const felder = $$('.zeile input,.zeile select', f), meldung = $('#meldung'); f.datum.min = berlin().tag; f.datum.max = plus(berlin().tag, 1826); meldung.textContent = grundtext;
    felder.forEach(el => ['input', 'change'].forEach(ev => el.addEventListener(ev, () => {
      pruef(el); $('#fertig').hidden = true; if (el.name === 'datum') { hinweisDatum(); if (f.zeit.value) { zeitFehler(); pruef(f.zeit); } } if (el.name === 'zeit') zeitFehler();
      if (el.name === 'personen') { eigen = ganz(el.value); statt = 0; gefragt = 0; vieleHinweis(); }
      if (reg && ev === 'input' && f.art.value === 'feier') { if (el.name === 'personen') { if (eigen > 1) plan.n = Math.min(100, eigen); zeig(); } if (el.name === 'anlass') { plan.anlass = el.value; const r = $$('[name=anlassP]').find(x => x.value === el.value); $$('[name=anlassP]').forEach(x => x.checked = x === r); zeig(); } }
    })));
    $$('[name=art]', f).forEach(r => r.addEventListener('change', () => { modus(r.value); zeig(); }));
    f.addEventListener('submit', e => {
      e.preventDefault(); $('#fertig').hidden = true; zeitFehler();
      const ruhetag = el => el.name === 'datum' && f.art.value === 'tisch' && gueltig(el) && !auf(el.value);
      const bad = felder.filter(el => { if (el.disabled) return false; const ok = pruef(el) && !ruhetag(el); el.closest('.zeile').classList.toggle('falsch', !ok); if (!ok) el.setAttribute('aria-invalid', 'true'); return !ok; });
      const d = f.datum.value, heute = berlin().tag, fern = d && d > f.datum.max, rum = d && d < heute, zeitRum = !f.zeit.disabled && !gueltig(f.zeit) && f.zeit.value && f.zeit.checkValidity();
      $('#datum-f').textContent = ruhetag(f.datum) ? '' : fern ? 'Bitte ein Datum in den nächsten fünf Jahren.' : rum ? 'Dieser Tag ist schon vorbei.' : 'Bitte ein Datum ab heute.';
      if (bad.length) { meldung.textContent = zeitRum && bad.length === 1 ? `${f.zeit.value} Uhr ist heute schon vorbei. Wählt bitte eine spätere Zeit oder einen anderen Tag.` : rum && bad.length === 1 ? 'Dieser Tag ist schon vorbei. Wählt bitte ein neues Datum.' : bad.length === 1 && bad[0].value ? 'Eine Angabe passt noch nicht. Sie ist rot markiert.' : bad.length === 1 ? 'Es fehlt noch 1 Angabe. Sie ist rot markiert.' : `Es fehlen noch ${bad.length} Angaben. Sie sind rot markiert.`; bad[0].focus(); return; }
      const n = ganz(f.personen.value); if (n >= 1000 && gefragt !== n) { gefragt = n; meldung.textContent = `Seid Ihr wirklich ${n.toLocaleString('de-DE')}? Wenn ja, tippt noch einmal auf „${$('#senden').textContent}“.`; f.personen.focus(); return; }
      const [b, t] = nachricht(); $('#betreff').textContent = b; $('#nachricht').textContent = t; $('#kopiert').textContent = ''; $('#fertig').hidden = false;
      if (demo) { meldung.textContent = 'Eure Nachricht ist fertig. Sie steht gleich hier darunter.'; $('#demo').textContent = 'Demo: Es wurde nichts gesendet. So sieht die fertige Nachricht aus.'; $('#fertig').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'nearest' }); }
      else { meldung.textContent = 'Euer Mailprogramm öffnet sich mit der fertigen Anfrage. Dort nur noch auf Senden tippen.'; $('#demo').textContent = `Kein Mailprogramm aufgegangen? Kopiert den Text oder ruft uns an: ${K.telefon}`; location.href = `mailto:${K.mail}?subject=${encodeURIComponent(b)}&body=${encodeURIComponent(t.replace(/\n/g, '\r\n'))}`; }
    });
    $('#kopieren').addEventListener('click', async () => {
      const t = $('#betreff').textContent + '\n\n' + $('#nachricht').textContent; let ok = false;
      try { await navigator.clipboard.writeText(t); ok = true; } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); try { ok = document.execCommand('copy'); } catch (x) {} a.remove(); $('#kopieren').focus(); }
      $('#kopiert').textContent = !ok ? `Kopieren hat nicht geklappt. Ruft uns bitte an: ${K.telefon}` : demo ? 'Kopiert.' : `Kopiert. Schickt den Text an ${K.mail}.`;
    });
    if (anl) f.anlass.value = anl; if (parseInt(q.get('gaeste')) > 0) { f.personen.value = parseInt(q.get('gaeste')); if (parseInt(q.get('gaeste')) > 100) eigen = parseInt(q.get('gaeste')); }
    modus(q.get('art') === 'tisch' || q.get('art') === 'feier' ? q.get('art') : f.dataset.art); if (anl) pruef(f.anlass); vieleHinweis();
    /* „Weiter“ von Start nach /feiern/ nimmt die Angaben mit. Sie liegen nur für diesen einen Wechsel im Browser-Tab. */
    const M = 'albatros-weiter', mit = ['datum', 'ort', 'wer', 'kontakt'];
    if (!fest && $('#weiter')) $('#weiter').addEventListener('click', () => { try { sessionStorage.setItem(M, JSON.stringify(Object.fromEntries(mit.map(k => [k, f[k].value])))); } catch (e) {} });
    if (fest) try { const g = JSON.parse(sessionStorage.getItem(M) || 'null'); sessionStorage.removeItem(M); if (g) { mit.forEach(k => { if (g[k] && !f[k].value) { f[k].value = g[k]; pruef(f[k]); } }); hinweisDatum(); } } catch (e) {}
  }
  if (reg) {
    reg.addEventListener('input', () => zahl(reg.value)); $('#minus').onclick = () => zahl(plan.n - 1); $('#plus').onclick = () => zahl(plan.n + 1);
    $$('[name=form]').forEach(r => { r.checked = r.value === plan.form; r.onchange = () => { plan.form = r.value; zeig(); }; });
    $$('[name=anlassP]').forEach(r => { r.checked = r.value === plan.anlass; r.onchange = () => { plan.anlass = r.value; if (f) { modus('feier'); f.anlass.value = r.value; pruef(f.anlass); $('#fertig').hidden = true; } zeig(); }; });
    if (fest) $('#weiter').addEventListener('click', () => { const nw = wieViele(); modus('feier'); f.personen.value = nw; pruef(f.personen); vieleHinweis(); $('#anfrage').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); (!f.anlass.value ? f.anlass : f.datum.value ? f.ort.value ? f.wer : f.ort : f.datum).focus({ preventScroll: true }); });
    zeig();
  }

  /* ---------- 3D erst laden, wenn die Seite steht und die Bühne zu sehen ist ---------- */
  if (stage) {
    const ordner = document.currentScript ? document.currentScript.src.replace(/seite\.js.*/, '') : 'js/', H = document.documentElement; let geladen = false;
    const lade = () => {
      if (geladen) return; geladen = true; let ok = false;
      try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); ok = !!g; const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) {}
      const aus = () => { H.classList.add('kein-gl'); dispatchEvent(new Event('ohne3d')); };
      if (!ok) return aus();
      const s = document.createElement('script'); s.src = ordner + 'feld.js'; s.onerror = aus; document.head.append(s);
    };
    const spar = navigator.connection && navigator.connection.saveData;
    if (spar) { H.classList.add('spart'); const z = $('#zeigs'); if (z) z.addEventListener('click', () => { if (!geladen) { window.__vormachen = true; lade(); } }); const p = $('#planer'); p && p.addEventListener('pointerdown', lade, { once: true }); }
    else { const los = () => new IntersectionObserver((e, io) => { if (e.some(x => x.isIntersecting)) { io.disconnect(); 'requestIdleCallback' in window ? requestIdleCallback(lade, { timeout: 900 }) : setTimeout(lade, 120); } }, { rootMargin: '300px' }).observe(stage); document.readyState === 'complete' ? los() : addEventListener('load', los); }
  }

  /* ---------- Bewegung beim Erscheinen: Striche, rollende Bälle, Weg auf der Skizze ---------- */
  const rollen = k => { const w = k.parentNode.offsetWidth, loch = $('.loch', k.parentNode), d = loch.offsetLeft + loch.offsetWidth / 2 - k.offsetLeft - k.offsetWidth / 2; k.animate([{ transform: 'translateX(0) rotate(0)' }, { transform: `translateX(${d}px) rotate(${d * 2}deg)`, offset: .88, easing: 'ease-in' }, { transform: `translateX(${d}px) scale(.35)`, opacity: 0 }], { duration: 900 + w * 1.1, easing: 'cubic-bezier(.15,.7,.3,1)', fill: 'forwards', delay: 250 }); };
  const wegball = () => { const p = $('#weg'), b = $('#wegball'), L = p.getTotalLength(), t0 = performance.now(), D = 2600; const s = t => { const u = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - u, 2.4), q = p.getPointAtLength(L * Math.max(0, e)), aus = u > .93 ? 1 - (u - .93) / .07 * .6 : 1; b.setAttribute('transform', `translate(${q.x - (u > .93 ? (u - .93) / .07 * 26 : 0)} ${q.y}) scale(${aus})`); if (u < 1) requestAnimationFrame(s); }; requestAnimationFrame(s); };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('da'); if (RM) return; const k = $('.kugel', e.target); if (k) rollen(k); if (e.target.classList.contains('lage')) wegball(); }), { threshold: .45 });
    $$('.ohne li,.bahn,.unter .bande,.lage,.ablauf li,.anlass').forEach(x => io.observe(x));
  } else $$('.ohne li,.ablauf li').forEach(x => x.classList.add('da'));

  /* ---------- Speisekarte: Ein Ball rollt mit durch die Karte ---------- */
  const sp = $('#speisen');
  if (sp) {
    const svg = $('#spur'), bl = $('#spurball'); let P, L = 0, H = 0, W = 0, hier = 0, ziel = 0, laeuft = false;
    const setz = () => { const a = P.getPointAtLength(L * hier); bl.style.transform = `translate(${a.x}px,${a.y}px) rotate(${hier * L * 1.6}deg)`; };
    const baue = () => {
      const r = svg.parentNode; if (r.offsetHeight === H && r.offsetWidth === W) return; W = r.offsetWidth; H = r.offsetHeight; const br = W < 80 ? 22 : 64, a = (W - br) / 2 - 4, m = W / 2; let d = `M${m} ${br}`;
      const st = Math.max(3, Math.round(H / (W < 80 ? 260 : 420))), h = (H - 2 * br) / st; for (let i = 0; i < st; i++) { const x = m + (i % 2 ? -1 : 1) * a * 1.25, y = br + i * h; d += `C${x} ${y + h * .3} ${x} ${y + h * .7} ${m} ${y + h}`; }
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = `<path d="${d}" stroke="#fff" stroke-width="${br + 10}"/><path d="${d}" stroke="#5fbd66" stroke-width="${br}"/><path id="spurweg" d="${d}" stroke="#d9f2d6" stroke-width="2" stroke-dasharray="2 12"/><g transform="translate(${m} ${H - br})"><circle r="${br * .46}" fill="#fff"/><circle r="${br * .22}" fill="#0b2a22"/></g>`;
      P = $('#spurweg'); L = P.getTotalLength(); messen(); hier = ziel; setz();
    };
    const messen = () => { const r = sp.getBoundingClientRect(); ziel = Math.min(1, Math.max(0, (innerHeight * .62 - r.top) / r.height)); };
    const zug = () => { hier += (ziel - hier) * .12; if (Math.abs(ziel - hier) < .0006) hier = ziel; setz(); if (hier !== ziel) requestAnimationFrame(zug); else laeuft = false; };
    baue(); if ('ResizeObserver' in window) new ResizeObserver(baue).observe(sp);
    if (RM) bl.style.display = 'none'; else addEventListener('scroll', () => { messen(); if (!laeuft) { laeuft = true; requestAnimationFrame(zug); } }, { passive: true });
  }
})();
