/* Gesamttest Weihnachts-Stromwerkstatt 2.0 (Handbuch S. 18, Pflichttests + Kapitel-Abnahmen; seit 09.12.2026 mit Kapitel 5 Stromsicherheit).
   Läuft im Browser auf der App-Seite: Skript laden, dann `await GESAMTTEST()`.
   Sprachausgabe wird nur gezählt, nicht abgespielt. */
window.GESAMTTEST = async function GESAMTTEST() {
  const erg = [];
  const pruef = (bereich, test, ok, info = '') => erg.push({ bereich, test, ok: ok === null ? null : !!ok, info: String(info) });
  const warte = (ms) => new Promise((r) => setTimeout(r, ms));
  const geh = async (hash) => { location.hash = hash; await warte(350); };
  const sichtbar = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  const knopf = (t) => [...document.querySelectorAll('button')].find((b) => sichtbar(b) && !b.disabled && b.textContent.trim().startsWith(t));
  const pilleText = () => (document.querySelector('.pille') || {}).textContent?.trim() || '';
  const klick = (el) => el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  const enter = (el) => el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
  const detailOffen = () => [...document.querySelectorAll('.detail')].find(sichtbar);

  /* Fehler und Sprachausgabe mitschneiden */
  if (!window.__gt) {
    window.__gt = { fehler: [], speak: 0, cancel: 0, texte: [] };
    addEventListener('error', (e) => __gt.fehler.push(e.message));
    addEventListener('unhandledrejection', (e) => __gt.fehler.push('Promise: ' + (e.reason && e.reason.message || e.reason)));
    const ce = console.error.bind(console); console.error = (...a) => { __gt.fehler.push(a.join(' ')); ce(...a); };
    try {
      const c0 = speechSynthesis.cancel.bind(speechSynthesis);
      speechSynthesis.speak = (u) => { __gt.speak++; __gt.texte.push(u.text); };
      speechSynthesis.cancel = () => { __gt.cancel++; c0(); };
    } catch { /* keine Sprachausgabe */ }
  }
  __gt.fehler = [];

  const ZUSTAND = {
    'ohne-strom': [() => W1, () => { W1 = neuW1(); }, neuW1],
    quellen: [() => W3, () => { W3 = neuW3(); }, neuW3],
    reise: [() => W4, () => { W4 = neuW4(); }, neuW4],
    zukunft: [() => W5, () => { W5 = neuW5(); }, neuW5],
    sicher: [() => W8, () => { W8 = neuW8(); }, neuW8],
    labor: [() => W2, () => { W2 = neuW2(); }, neuW2],
    karte: [() => W6, () => { W6 = neuW6(); }, neuW6],
  };
  const vw = `${innerWidth}×${innerHeight}`;

  /* ---------- Startseite und Lichterkette */
  await geh('#'); alleZuruecksetzen(); await warte(150);   // „Neue Gruppe“ gibt es nur auf der Startseite
  const kacheln = [...document.querySelectorAll('.kachel')];
  pruef('Start', `7 Kacheln ohne Scrollen (${vw})`, kacheln.length === 7 && WELTEN.length === 7 && kacheln.every((k) => k.getBoundingClientRect().bottom <= innerHeight + 1) && document.documentElement.scrollHeight <= innerHeight + 1, kacheln.length + ' Kacheln');
  pruef('Start', 'Kacheltitel nicht abgeschnitten', kacheln.every((k) => { const b = k.querySelector('b'); return b.scrollWidth <= b.clientWidth + 1; }));
  pruef('Start', 'Keine Klassenwahl', !/Klasse/i.test(document.body.innerText));
  const kette = () => (document.querySelector('.start .girlande')?.getAttribute('aria-label') || '').match(/(\d) von 7/)?.[1];
  pruef('Lichterkette', 'Nach Reset 0 von 7', kette() === '0');
  await geh('#ohne-strom'); await geh('#reise'); await geh('#');
  pruef('Lichterkette', 'Nach 2 Kapiteln 2 von 7', kette() === '2', kette());
  await geh('#labor'); await geh('#karte'); await geh('#');
  pruef('Lichterkette', 'Bleibt beim Kapitelwechsel erhalten (4 von 7)', kette() === '4', kette());
  klick(document.getElementById('neueGruppe')); await warte(100);
  pruef('Lichterkette', 'Neue Gruppe fragt nach', !!document.querySelector('.dialog-hinter'));
  knopf('Abbrechen')?.click(); await warte(100);
  pruef('Lichterkette', 'Abbrechen lässt Kette an', kette() === '4');
  klick(document.getElementById('neueGruppe')); await warte(100); knopf('Ja, neu starten')?.click(); await warte(200);
  pruef('Lichterkette', 'Bestätigen setzt auf 0 zurück', kette() === '0');

  /* ---------- Pflichttests je Kapitel */
  for (const [i, w] of WELTEN.entries()) {
    const B = `K${i + 1}`;
    const [hol, neu, frisch] = ZUSTAND[w.id];
    neu(); await geh('#' + w.id);
    const kn = document.getElementById('kopfName');
    pruef(B, 'Kapitel öffnet, Titel stimmt', kn.textContent === w.name && document.getElementById('kopfNr').textContent === String(i + 1));
    const wk = document.getElementById('weiterKap'), soll = WELTEN[i + 1];
    pruef(B, 'Pfeil → führt zum nächsten Kapitel', soll ? !wk.hidden && wk.getAttribute('href') === '#' + soll.id : wk.hidden, soll ? soll.name : 'letztes Kapitel');
    pruef(B, `Titel nicht abgeschnitten (${vw})`, kn.scrollWidth <= kn.clientWidth + 1, `${kn.scrollWidth}/${kn.clientWidth}`);
    const draussen = [...document.querySelectorAll('button, a, [role=button]')].filter(sichtbar).filter((el) => { const r = el.getBoundingClientRect(); if (el.closest('svg')) return Math.min(r.right, innerWidth) - Math.max(r.left, 0) < 44 || Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) < 44; return r.bottom > innerHeight + 1 || r.right > innerWidth + 1; });
    pruef(B, `Kernaktionen ohne Scrollen (${vw})`, document.documentElement.scrollHeight <= innerHeight + 1 && !draussen.length, draussen.map((e) => e.textContent.trim() || e.getAttribute('aria-label')).join(', '));
    const bild = document.querySelector('.kapitel .bild'), kopf = document.querySelector('header, .kopf');
    const flaeche = innerWidth * (innerHeight - (kopf ? kopf.getBoundingClientRect().bottom : 0));
    const anteil = bild ? Math.round(100 * bild.getBoundingClientRect().width * bild.getBoundingClientRect().height / flaeche) : 0;
    pruef(B, 'Bildanteil ca. 75–80 %', anteil >= 70, anteil + ' %');
    const aktionen = [...document.querySelectorAll('.aktionen button')].filter(sichtbar).filter((b) => !b.classList.contains('klein-symbol'));
    pruef(B, 'Höchstens 3 Aktionsknöpfe', aktionen.length <= 3, aktionen.map((b) => b.textContent.trim()).join(' | '));
    const saetze = pilleText().split(/(?<=[.!?])\s+/).filter(Boolean).length;
    pruef(B, 'Höchstens 2 Sätze im Hinweis', saetze <= 2, pilleText());
    pruef(B, 'Keine Klassenwahl', !/Klasse/i.test(document.getElementById('inhalt').innerText));
    const texte = [...document.querySelectorAll('header button, .aktionen button')].filter(sichtbar).map((b) => b.textContent.trim()).filter(Boolean);
    pruef(B, 'Keine doppelten Schalter', new Set(texte).size === texte.length, texte.join(' | '));
    const klein = [...document.querySelectorAll('button, .aktionen a')].filter(sichtbar).filter((b) => { const r = b.getBoundingClientRect(); return r.width < 44 || r.height < 44; });
    pruef(B, 'Knöpfe mindestens 44 × 44 px', !klein.length, klein.map((b) => `${b.textContent.trim() || b.getAttribute('aria-label')} ${Math.round(b.getBoundingClientRect().width)}×${Math.round(b.getBoundingClientRect().height)}`).join(', '));

    /* Bildaktionen: Maus (click, auch Touch löst click aus) und Tastatur (Enter, Leertaste) */
    const ziele = () => [...document.querySelectorAll('#inhalt svg [tabindex="0"]')].filter(sichtbar);
    const n = ziele().length, stumm = [], ohneName = [], zuKlein = [], ueberlauf = [];
    for (const z of ziele()) {
      if (!z.getAttribute('aria-label')) ohneName.push(z.dataset.teil || z.id || z.getAttribute('class'));
      const r = z.getBoundingClientRect(); if (r.width < 44 || r.height < 44) zuKlein.push(`${z.getAttribute('aria-label')} ${Math.round(r.width)}×${Math.round(r.height)}`);
    }
    for (const art of ['Maus', 'Tastatur']) {
      for (let k = 0; k < n; k++) {
        neu(); zeige(); await warte(60);
        const z = ziele()[k]; if (!z) continue;
        let m = 0; const mo = new MutationObserver((l) => { m += l.length; });
        await warte(40); mo.observe(document.getElementById('inhalt'), { subtree: true, childList: true, attributes: true, characterData: true });
        await warte(60); const grund = m; m = 0;
        const sp = __gt.speak;
        art === 'Maus' ? klick(z) : enter(z);
        await warte(120); mo.disconnect();
        if (m <= grund && __gt.speak === sp) stumm.push(`${art}: ${z.getAttribute('aria-label')}`);
        const d = detailOffen(); if (d && d.scrollHeight > d.clientHeight + 2) ueberlauf.push(z.getAttribute('aria-label'));
      }
    }
    pruef(B, `Bildaktionen per Maus und Tastatur (${n} Ziele)`, !stumm.length, stumm.join(' · '));
    pruef(B, 'Bildziele haben Namen', !ohneName.length, ohneName.join(', '));
    pruef(B, 'Bildziele mindestens 44 px', !zuKlein.length, zuKlein.join(' · '));
    pruef(B, 'Detailfenster ohne Scrollen', !ueberlauf.length, ueberlauf.join(', '));

    /* Audio: Vorlesen wiederholbar, Wechsel stoppt */
    neu(); zeige(); await warte(80);
    const s0 = __gt.speak; klick(document.getElementById('vorlesenKnopf')); await warte(30); document.getElementById('vorlesenKnopf').classList.remove('spricht'); sprechKnopf = null; klick(document.getElementById('vorlesenKnopf')); await warte(30);
    pruef(B, 'Vorlesen wiederholbar', __gt.speak - s0 >= 2 && __gt.texte.at(-1), __gt.texte.at(-1)?.slice(0, 60));
    const c0 = __gt.cancel; await geh('#' + (WELTEN[i + 1] || WELTEN[0]).id);
    pruef(B, 'Kapitelwechsel stoppt die Stimme', __gt.cancel > c0);

    /* Zurücksetzen stellt Ausgangszustand her */
    neu(); await geh('#' + w.id);
    for (const z of ziele().slice(0, 3)) { klick(z); await warte(60); }
    for (const b of [...document.querySelectorAll('.aktionen button')].filter(sichtbar).filter((b) => !b.classList.contains('klein-symbol')).slice(0, 2)) { if (!b.disabled) b.click(); await warte(80); }
    const veraendert = JSON.stringify(hol()) !== JSON.stringify(frisch());
    const reset = knopf('Zurücksetzen') || knopf('Neues Motiv');
    if (reset) { reset.click(); await warte(150); if (document.querySelector('.dialog-hinter')) { knopf('Ja')?.click(); await warte(150); } }
    pruef(B, 'Zurücksetzen stellt Ausgangszustand her', reset ? JSON.stringify(hol()) === JSON.stringify(frisch()) : null, reset ? (veraendert ? 'Zustand war verändert' : 'Zustand war unverändert') : 'kein Zurücksetzen-Knopf');

    /* Zurück zum Menü */
    klick(document.getElementById('heim')); await warte(300);
    pruef(B, 'Zurück zum Menü', !!document.querySelector('.kachel-feld') && !location.hash.slice(1));
  }

  /* ---------- Fachliche Abnahme je Kapitel */
  // K1 Eine Welt ohne Strom
  W1 = neuW1(); await geh('#ohne-strom');
  const ding = (id) => document.querySelector(`.ding[data-ding="${id}"]`);
  klick(document.getElementById('w1haupt')); await warte(120);
  pruef('K1 fachlich', 'Hauptschalter aus: Kerze bleibt an', W1.haupt === false && !ding('kerze').classList.contains('aus'));
  pruef('K1 fachlich', 'Tablet läuft im Akkubetrieb weiter', !ding('tablet').classList.contains('aus') && ding('tablet').classList.contains('akkubetrieb'));
  const netz = Object.keys(DINGE).filter((d) => DINGE[d].kreis && !DINGE[d].akku);
  pruef('K1 fachlich', 'Netzgeräte reagieren sichtbar', netz.every((d) => ding(d)?.classList.contains('aus')), netz.filter((d) => !ding(d)?.classList.contains('aus')).join(', '));
  klick(document.getElementById('w1haupt')); await warte(120);
  for (const k of Object.keys(W1.sich)) {
    W1 = neuW1(); zeige(); await warte(60);
    klick(document.querySelector(`.raumschalter[data-kreis="${k}"]`)); await warte(80);
    const falsch = Object.keys(DINGE).filter((d) => DINGE[d].kreis && !DINGE[d].akku && ding(d)).filter((d) => ding(d).classList.contains('aus') !== (DINGE[d].kreis === k));
    pruef('K1 fachlich', `Raumschalter ${k} wirkt nur auf seinen Raum`, W1.sich[k] === false && !falsch.length, falsch.join(', '));
  }
  // K2 Woher kommt der Strom?
  W3 = neuW3(); await geh('#quellen');
  pruef('K2 fachlich', 'Sieben Anlagen', Object.keys(QUELLEN).length === 7);
  const hatGen = (q) => QUELLEN[q].kette.some((k) => k[0] === 'generator');
  const solar = Object.keys(QUELLEN).filter((id) => QUELLEN[id].kette.some((k) => k[0] === 'solarzelle'));
  pruef('K2 fachlich', 'Solarzelle ohne Generator', solar.length === 1 && !hatGen(solar[0]), solar.join());
  pruef('K2 fachlich', 'Wind, Wasser, thermische Anlagen mit Generator', Object.entries(QUELLEN).filter(([, q]) => !q.kette.some((k) => k[0] === 'solarzelle')).every(([id]) => hatGen(id)));
  let erreichbar = 0;
  for (const z of [...document.querySelectorAll('#inhalt svg [tabindex="0"]')]) { klick(z); await warte(80); if (detailOffen()) erreichbar++; detailSchliessen(document.querySelector('.bild')); await warte(40); }
  pruef('K2 fachlich', 'Alle sieben Anlagen erreichbar (Detail öffnet)', erreichbar >= 7, erreichbar + ' Details');
  // K3 Die Reise des Stroms
  W4 = neuW4(); W4.stand = STATIONEN4.length - 1; await geh('#reise'); zeige(); await warte(150);
  pruef('K3 fachlich', 'Reise endet mit leuchtender Lampe', document.querySelector('.kapitel').classList.contains('hell'));
  pruef('K3 fachlich', 'Erdkabel sichtbar', /Erdkabel/.test(document.querySelector('#inhalt svg').innerHTML));
  // K4 Die Stadt der Zukunft
  W5 = neuW5(); await geh('#zukunft');
  const s1 = W5.speicher; knopf('Nächster Schritt')?.click(); await warte(150);
  pruef('K4 fachlich', 'Sonne + Wind, Überschuss: Speicher füllt sich', W5.speicher > s1, `${s1} → ${W5.speicher}`);
  W5.nacht = true; W5.wind = false; zeige(); await warte(100);
  const s2 = W5.speicher; knopf('Nächster Schritt')?.click(); await warte(150);
  pruef('K4 fachlich', 'Nachts ohne Wind leert sich der Speicher', W5.speicher < s2, `${s2} → ${W5.speicher}`);
  while (W5.speicher > 0) { knopf('Nächster Schritt')?.click(); await warte(80); }
  knopf('Nächster Schritt')?.click(); await warte(150);
  pruef('K4 fachlich', 'Leerer Speicher liefert nichts', W5.speicher === 0 && /Speicher leer/.test(pilleText()) && rechne5(W5).raus === 0, pilleText());
  W5 = neuW5(); zeige(); await warte(80);
  const vorher = document.querySelector('#inhalt svg').innerHTML, b0 = rechne5(W5).bedarf;
  const spar = document.querySelector('#inhalt [aria-label^="Energiesparen"]'); if (spar) { klick(spar); await warte(150); }
  pruef('K4 fachlich', 'Sparen senkt den Bedarf sichtbar', W5.sparen && rechne5(W5).bedarf < b0 && document.querySelector('#inhalt svg').innerHTML !== vorher, `Bedarf ${b0} → ${rechne5(W5).bedarf}`);
  // K5 Strom kann gefährlich sein! (Arbeitsauftrag Stromsicherheit mit Notfall)
  const tonVorher = SPRACHE.an; SPRACHE.an = true;          // Sprachausgabe wird nur gezählt
  const gesagt = async (fn, ms = 120) => { const t0 = __gt.texte.length; await fn(); await warte(ms); return __gt.texte.slice(t0).join(' '); };
  W8 = neuW8(); await geh('#sicher');
  const situ = [...document.querySelectorAll('.situ8')];
  pruef('K5 fachlich', 'Acht Situationen als Bilder', situ.length === 8 && situ.every(sichtbar), situ.map((e) => e.dataset.sit).join(', '));
  pruef('K5 fachlich', 'Rote Stoppsymbole in allen acht Bildern', situ.every((e) => e.querySelector('.verbot8 circle[stroke="#e0322b"]')));
  const ERWARTET = { finger: /niemals deine Finger in eine Steckdose/, dinge: /Scheren, Stifte und andere Gegenstände/, foehn: /nicht in der Nähe der Badewanne.*Hole sofort Hilfe/, kabel: /keine kaputten Kabel.*Erwachsenen Bescheid/,
    hochspannung: /niemals auf Strommasten.*ohne Berührung.*heruntergefallenen Leitungen/, bahn: /nur an erlaubten Übergängen.*Signale.*niemals auf Eisenbahnwagen.*Oberleitungen.*ohne Berührung/, drachen: /weit entfernt von Stromleitungen.*hole Hilfe/, umspannwerk: /außerhalb der Zäune/ };
  for (const el of situ) {
    const id = el.dataset.sit;
    const sp = await gesagt(() => klick(el));
    const d = detailOffen(), gb = d && d.querySelector('.detail-bild svg');
    pruef('K5 fachlich', `${id}: Gefahr wird gesprochen`, ERWARTET[id] && ERWARTET[id].test(sp), sp.slice(0, 70));
    pruef('K5 fachlich', `${id}: sicheres Verhalten im Bild mit grünem Haken`, !!gb && gb.innerHTML.includes('fill="#2f8a5a"') && /So ist es richtig/.test(gb.textContent) && !d.querySelector('.detail-bild .verbot8'));
    pruef('K5 fachlich', `${id}: Detail ohne Scrollen`, d && d.scrollHeight <= d.clientHeight + 2, d && `${d.scrollHeight}/${d.clientHeight}`);
    const wieder = await gesagt(() => klick(d.querySelector('.anhoeren')));
    pruef('K5 fachlich', `${id}: jederzeit wiederholbar (Anhören)`, ERWARTET[id].test(wieder));
    detailSchliessen(document.querySelector('.bild')); await warte(40);
  }
  pruef('K5 fachlich', 'Alle acht gesehen: grüne Haken, Hinweis und „Im Notfall“ hervorgehoben', W8.gesehen.length === 8 && situ.every((e) => e.classList.contains('gesehen')) && /alle 8 Gefahren/.test(pilleText()) && knopf('Im Notfall')?.classList.contains('an'), pilleText());
  const warum = await gesagt(() => klick(document.getElementById('s8birne')));
  let warumAlle = warum; for (let k = 0; k < 2; k++) warumAlle += ' ' + await gesagt(() => document.querySelector('.detail .weiter').click());
  pruef('K5 fachlich', 'Glühbirne erklärt: Körper, Herz, Muskeln, Verbrennungen, unsichtbar, Wasser mit gelösten Stoffen', /durch unseren Körper/.test(warumAlle) && /Muskeln und unser Herz/.test(warumAlle) && /Verbrennungen/.test(warumAlle) && /weder sehen noch hören/.test(warumAlle) && /Wasser mit gelösten Stoffen kann Strom leiten/.test(warumAlle));
  detailSchliessen(document.querySelector('.bild'));
  let exp = await gesagt(() => knopf('Sicher experimentieren').click()); for (let k = 0; k < 2; k++) exp += ' ' + await gesagt(() => document.querySelector('.detail .weiter').click());
  pruef('K5 fachlich', 'Sicher experimentieren: 3 V unter Aufsicht, 230 V lebensgefährlich, Hochspannung ohne Berührung', /3-Volt-Batterie.*unter Aufsicht/.test(exp) && /kurzschließen oder in den Mund/.test(exp) && /Knopfzellen werden von Erwachsenen/.test(exp) && /230-Volt-Steckdose: Lebensgefährlich/.test(exp) && /Hochspannung: Besonders gefährlich, sogar ohne direkte Berührung/.test(exp));
  detailSchliessen(document.querySelector('.bild'));
  knopf('Im Notfall').click(); await warte(150);
  const regeln = [...document.querySelectorAll('.regel8')];
  pruef('K5 Notfall', 'Vier große Merksymbole sichtbar (Stopp, Abstand, Hilfe, Notruf)', regeln.length === 4 && regeln.every(sichtbar) && regeln.every((r) => r.getBoundingClientRect().height > 300) && /STOPP.*ABSTAND.*HILFE.*NOTRUF/s.test(regeln.map((r) => r.textContent).join(' ')));
  pruef('K5 Notfall', 'Ohne neues Hauptmenü (gleiches Kapitel, gleiche Adresse)', location.hash === '#sicher' && document.getElementById('kopfNr').textContent === '5');
  const RW = [/Stopp.*Berühre die verletzte Person, Kabel oder Geräte nicht/, /Abstand.*Gefahrenstelle weg.*Bahnstrom niemals näher/, /Hilfe.*Rufe laut um Hilfe.*nicht, die Person selbst vom Strom zu trennen/, /Notruf.*eins eins zwei.*sicherer Entfernung.*wo du bist.*erst auf, wenn sie es sagt/];
  for (const [k, r] of regeln.entries()) {
    const sp = await gesagt(() => klick(r));
    pruef('K5 Notfall', `Symbol ${k + 1} spricht seine Regel`, RW[k].test(sp) && r.classList.contains('aktiv8'), sp.slice(0, 60));
  }
  pruef('K5 Notfall', 'Merksymbole bleiben sichtbar', regeln.every(sichtbar) && !detailOffen());
  W8.regel = -1; zeige(); await warte(80);
  const folge = []; for (let k = 0; k < 4; k++) { klick(document.getElementById('s8birne')); await warte(40); folge.push(W8.regel); }
  knopf('Nächste Regel').click(); await warte(40); folge.push(W8.regel);
  pruef('K5 Notfall', 'Glühbirne führt durch die vier Regeln', folge.join() === '0,1,2,3,0', folge.join());
  pruef('K5 Notfall', 'Kein echter Notruf aus der App', !document.querySelector('a[href^="tel:"]') && !/tel:/.test(document.getElementById('inhalt').innerHTML));
  const er = await gesagt(() => klick(document.getElementById('s8erwachsene')));
  const ed = detailOffen();
  pruef('K5 Notfall', 'Hinweis für Erwachsene vollständig, nicht automatisch gesprochen', ed && /Stromzufuhr nur gefahrlos/.test(ed.textContent) && /Rettungskräfte abwarten/.test(ed.textContent) && /Wiederbelebung nach Anleitung der Leitstelle/.test(ed.textContent) && /medizinisch abklären/.test(ed.textContent) && !er, er.slice(0, 40));
  pruef('K5 Notfall', 'Hinweis ohne Scrollen', ed && ed.scrollHeight <= ed.clientHeight + 2);
  detailSchliessen(document.querySelector('.bild'));
  knopf('Zu den Gefahren').click(); await warte(150);
  pruef('K5 fachlich', 'Zurück zu den Gefahren behält die Haken', document.querySelectorAll('.situ8.gesehen').length === 8);
  SPRACHE.an = tonVorher;
  // K6 Stromkreis-Labor
  const hell = () => +document.getElementById('w6schein').getAttribute('opacity');
  W2 = neuW2(); await geh('#labor');
  pruef('K6 fachlich', 'Schalter offen: dunkel', hell() === 0);
  knopf('An')?.click(); await warte(100);
  pruef('K6 fachlich', 'Schalter zu, Kupfer: leuchtet', hell() > 0);
  W2.ledUm = true; zeige(); await warte(60);
  pruef('K6 fachlich', 'LED falsch herum: dunkel', hell() === 0);
  for (const [id, s] of Object.entries(STOFFE6)) { W2 = { ...neuW2(), schalter: true, stoff: id }; zeige(); await warte(50); pruef('K6 fachlich', `${s.name}: ${s.leitet ? 'leuchtet' : 'dunkel'}`, s.leitet ? hell() > 0 : hell() === 0); }
  const stufen = []; for (let r = 0; r < STUFEN6.length; r++) { W2 = { ...neuW2(), schalter: true, r }; zeige(); await warte(50); stufen.push(hell()); }
  pruef('K6 fachlich', 'Größerer Widerstand: dunkler', stufen.every((x, k) => !k || x < stufen[k - 1]), stufen.join(' > '));
  // K7 Bring Weihnachten zum Leuchten
  for (const mo of Object.keys(MOTIVE)) {
    W6 = { ...neuW6(), ansicht: 'karte', motiv: mo }; await geh('#karte'); zeige(); await warte(80);
    const kap = () => document.querySelector('.k7'), lit = () => kap().classList.contains('leuchtet7');
    let frueh = false;
    for (let k = 0; k < BAU7.length - 1; k++) { knopf('Bauen').click(); await warte(30); knopf('Testen').click(); await warte(30); frueh = frueh || lit(); if (lit()) knopf('Testen').click(); }
    knopf('Bauen').click(); await warte(30); const vorTest = lit(); knopf('Testen').click(); await warte(60); const an = lit(); knopf('Testen').click(); await warte(60);
    pruef('K7 fachlich', `${MOTIVE[mo].name}: leuchtet nur bei geschlossenem, vollständigem Kreis`, !frueh && !vorTest && an && !lit());
    pruef('K7 fachlich', `${MOTIVE[mo].name}: Bastelanleitung erreichbar`, !!knopf('Bastelanleitung'));
  }
  W6 = neuW6(); zeige(); await warte(80);
  pruef('K7 fachlich', 'Anleitung direkt aus der Motivwahl', !!knopf('Direkt zur Bastelanleitung'));

  /* ---------- Konsole */
  pruef('Gesamt', 'Keine Konsolenfehler', !__gt.fehler.length, __gt.fehler.slice(0, 5).join(' | '));
  location.hash = ''; await warte(300); alleZuruecksetzen();
  return { vw, gesamt: erg.length, fehler: erg.filter((e) => e.ok === false), offen: erg.filter((e) => e.ok !== true && e.ok !== false), alle: erg };
};
