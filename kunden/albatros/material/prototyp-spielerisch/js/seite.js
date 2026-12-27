(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Planer */
  const reg = $('#gaeste'); let n = reg ? +reg.value : 24;
  const f = $('#anfrage');
  function gaeste(v, vonKarte) {
    n = Math.min(100, Math.max(2, Math.round(v) || 2)); if (!reg) return; reg.value = n; $('#zahl').textContent = n; reg.style.setProperty('--w', (n - 2) / 98 * 100 + '%');
    $('#uebernehmen').textContent = 'Weiter mit ' + n + ' Gästen'; if (window.Festwiese) window.Festwiese.set(n); if (f && !vonKarte) { f.personen.value = n; pruef(f.personen); }
  }
  if (reg) {
    reg.addEventListener('input', () => gaeste(reg.value));
    $('#minus').onclick = () => gaeste(n - 1); $('#plus').onclick = () => gaeste(n + 1);
    $$('[name=form]').forEach(r => r.onchange = () => window.Festwiese && window.Festwiese.set(0, r.value));
    $$('[name=anlassP]').forEach(r => r.onchange = () => { modus('feier'); f.anlass.value = r.value; pruef(f.anlass); });
    $('#uebernehmen').onclick = e => { e.preventDefault(); modus('feier'); gaeste(n); const a = $('[name=anlassP]:checked'); if (a) { f.anlass.value = a.value; pruef(f.anlass); } f.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); (a ? f.datum : f.anlass).focus({ preventScroll: true }); };
  }
  /* Scorekarte */
  function pruef(el) { const z = el.closest('.zeile'); if (!z) return; const ok = el.value.trim() !== '' && el.checkValidity(); z.classList.toggle('voll', ok); if (ok) { z.classList.remove('falsch'); el.removeAttribute('aria-invalid'); } return ok; }
  function modus(m) {
    if (!f) return; f.art.value = m; const feier = m === 'feier';
    $('#z-anlass').hidden = !feier; $('#z-zeit').hidden = feier; f.anlass.disabled = !feier; f.zeit.disabled = feier; f.anlass.required = feier; f.zeit.required = !feier;
    if (!feier && +f.personen.value > 20) { f.personen.value = ''; pruef(f.personen); }
    $('#senden').textContent = feier ? 'Feier anfragen' : 'Tisch anfragen';
  }
  if (f) {
    const d = new Date(); f.datum.min = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    $$('.zeile input,.zeile select', f).forEach(el => { el.addEventListener('input', () => { pruef(el); if (el.name === 'personen' && f.art.value === 'feier' && +el.value >= 2 && +el.value <= 100) gaeste(el.value, true); }); el.addEventListener('change', () => pruef(el)); });
    $$('[name=art]', f).forEach(r => r.onchange = () => modus(r.value));
    $$('[data-art]').forEach(a => a.addEventListener('click', () => modus(a.dataset.art)));
    f.noValidate = true;
    f.addEventListener('submit', e => {
      e.preventDefault(); const bad = $$('.zeile input,.zeile select', f).filter(el => { if (el.disabled) return false; const ok = pruef(el); el.closest('.zeile').classList.toggle('falsch', !ok); if (!ok) el.setAttribute('aria-invalid', 'true'); return !ok; });
      if (bad.length) { $('#meldung').textContent = `Es fehlen noch ${bad.length} Angaben. Sie sind rot hinterlegt.`.replace('fehlen noch 1 Angaben. Sie sind', 'fehlt noch 1 Angabe. Sie ist'); bad[0].focus(); return; }
      const feier = f.art.value === 'feier', dat = f.datum.value.split('-').reverse().join('.');
      const t = `Hallo Janett, Maria und Fabi,\n\nwir möchten gern ${feier ? 'bei Euch feiern' : 'einen Tisch reservieren'}.\n\n${feier ? 'Anlass: ' + f.anlass.value : 'Uhrzeit: ' + f.zeit.value}\nPersonen: ${f.personen.value}\nDatum: ${dat}\nWo: ${f.ort.value}\nName: ${f.wer.value}\nErreichbar unter: ${f.kontakt.value}\n\nViele Grüße\n${f.wer.value}`;
      $('#meldung').textContent = 'Euer Mailprogramm öffnet sich mit der fertigen Anfrage. Dort nur noch auf Senden tippen.';
      location.href = `mailto:albatros@golf-warnemuende.de?subject=${encodeURIComponent((feier ? 'Feier-Anfrage: ' + f.anlass.value : 'Tisch-Anfrage') + ' am ' + dat)}&body=${encodeURIComponent(t)}`;
    });
    modus('feier'); if (reg) gaeste(n);
  }
  /* Öffnungsstatus in deutscher Zeit */
  const st = $('.status');
  if (st) {
    const w = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], lang = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
    const upd = () => {
      const q = Object.fromEntries(new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
      const d = w.indexOf(q.weekday.replace('.', '')), m = +q.hour * 60 + +q.minute, auf = x => x !== 1 && x !== 2, off = auf(d) && m >= 720 && m < 1200;
      st.classList.toggle('auf', off);
      if (off) st.textContent = m < 1170 ? 'Jetzt geöffnet, warme Küche bis 19:30 Uhr' : 'Jetzt geöffnet bis 20 Uhr, die warme Küche ist zu';
      else { let k = 0; if (!(auf(d) && m < 720)) do k++; while (!auf((d + k) % 7)); st.textContent = 'Gerade geschlossen, wieder ' + (k === 0 ? 'heute' : k === 1 ? 'morgen' : 'am ' + lang[(d + k) % 7]) + ' ab 12 Uhr'; }
      $$('.zeiten tr').forEach(r => r.classList.toggle('heute', +r.dataset.t === d));
    }; upd(); setInterval(upd, 6e4);
  }
  /* Striche und rollende Bälle, einmal beim Erscheinen */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('da');
      const k = $('.kugel', e.target); if (k && !RM) k.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${k.offsetWidth - (innerWidth < 760 ? 31 : 46)}px)`, offset: .86 }, { transform: `translateX(${k.offsetWidth - (innerWidth < 760 ? 31 : 46)}px) scale(1)`, opacity: 0 }], { duration: 900 + k.offsetWidth * 1.2, easing: 'cubic-bezier(.15,.7,.3,1)', fill: 'forwards', delay: 250 }); }), { threshold: .6 });
    $$('.ohne li,.bahn').forEach(x => io.observe(x));
  } else $$('.ohne li').forEach(x => x.classList.add('da'));
})();
