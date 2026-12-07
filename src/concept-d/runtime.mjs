// Concept D runtime: Lee's app.js (QuickSite handover, 3 Dec 2026) as a mountable module.
// Changes from the handover: scoped to the mounted root; listeners, timers and animation
// frames are released on unmount; icons come from the bundled lucide package (no CDN);
// content is switched by the release flags in features.mjs; media slots come from media.mjs.
/* eslint-disable */
import { createIcons, ArrowLeft, ArrowRight, ArrowUp, BadgeCheck, Banknote, Building2, Calculator, Calendar, CalendarCheck, CalendarClock, CalendarRange, ChartGantt, ChevronDown, ChevronLeft, ChevronRight, CircleDot, ClipboardCheck, ClipboardList, Construction, CornerUpLeft, Eye, FileCheck2, FileDiff, FileKey, FileSpreadsheet, FileStack, Flag, FolderOpen, Gauge, Hand, HandHeart, HardHat, History, House, LayoutGrid, Library, Link, ListChecks, MapPin, Maximize2, MessageCircle, MonitorPlay, OctagonPause, Pause, PenLine, Play, PoundSterling, ReceiptPoundSterling, Rocket, RotateCcw, Route, Ruler, Scale, Send, ShieldCheck, ShoppingCart, Siren, SlidersHorizontal, Smartphone, Sparkle, Sparkles, Sunrise, Timer, TrendingUp, TriangleAlert, Users, Volume2, VolumeX, X, ZoomIn } from 'lucide';
import { FEATURES } from './features.mjs';
import { VOICE, VOICE_BASE, FILM, RECORDINGS } from './media.mjs';

const A = '/concept-d/';
const ICONS = { ArrowLeft, ArrowRight, ArrowUp, BadgeCheck, Banknote, Building2, Calculator, Calendar, CalendarCheck, CalendarClock, CalendarRange, ChartGantt, ChevronDown, ChevronLeft, ChevronRight, CircleDot, ClipboardCheck, ClipboardList, Construction, CornerUpLeft, Eye, FileCheck2, FileDiff, FileKey, FileSpreadsheet, FileStack, Flag, FolderOpen, Gauge, Hand, HandHeart, HardHat, History, House, LayoutGrid, Library, Link, ListChecks, MapPin, Maximize2, MessageCircle, MonitorPlay, OctagonPause, Pause, PenLine, Play, PoundSterling, ReceiptPoundSterling, Rocket, RotateCcw, Route, Ruler, Scale, Send, ShieldCheck, ShoppingCart, Siren, SlidersHorizontal, Smartphone, Sparkle, Sparkles, Sunrise, Timer, TrendingUp, TriangleAlert, Users, Volume2, VolumeX, X, ZoomIn };

export function initConceptD(root, { markup, navigate } = {}) {
  let alive = true;
  const ac = new AbortController(), signal = ac.signal;
  root.innerHTML = markup;

  // ---------- Release switches: unreleased capabilities stay off the page until their flag is on.
  const F = { ...FEATURES, voice: Object.keys(VOICE).length > 0 };
  const flagOk = (need) => !need || need.split(/\s+/).every((k) => (k[0] === '!' ? !F[k.slice(1)] : !!F[k]));
  root.querySelectorAll('[data-needs]').forEach((e) => { if (!flagOk(e.dataset.needs)) e.remove(); });
  root.querySelectorAll('[data-until]').forEach((e) => { if (flagOk(e.dataset.until)) e.remove(); });
  root.querySelectorAll('[data-needs],[data-until]').forEach((e) => { e.removeAttribute('data-needs'); e.removeAttribute('data-until'); });

  // ---------- Replaceable media: nothing shows until a final asset is listed in media.mjs.
  const filmBox = root.querySelector('#kd-film');
  if (filmBox) {
    if (FILM.src) filmBox.outerHTML = `<div class="film"><video id="filmv" src="${FILM.src}"${FILM.poster ? ` poster="${FILM.poster}"` : ''} muted playsinline preload="none" disablepictureinpicture></video><button class="sound" id="sound" type="button"><i data-lucide="volume-x"></i><span>Sound on</span></button></div>`;
    else filmBox.remove();
  }
  const recBox = root.querySelector('#kd-recordings');
  const recs = RECORDINGS.filter((r) => r.src && flagOk(r.needs));
  if (recBox) {
    if (recs.length) recBox.outerHTML = `<div class="h3">Platform demonstrations</div><div class="g2">${recs.map((r) => `<div><div class="film"><video src="${r.src}"${r.poster ? ` poster="${r.poster}"` : ''} controls playsinline preload="none"></video></div><div class="cap">${r.title}</div></div>`).join('')}</div>`;
    else recBox.remove();
  }
  if (F.voice) root.querySelector('#hear').hidden = false;

  // Concept D: Lucy-led website. Content is approved Kenvio information only:
  // kenvio.co.uk (incl. /pricing) and the Northgate demo screens captured on 1 Dec 2026.
  const $ = (s, r = root) => r.querySelector(s), $$ = (s, r = root) => [...r.querySelectorAll(s)];
  const icons = () => { if (alive) createIcons({icons: ICONS}); };

  // ---------- The journey. ok: true = seen in the Northgate demo; false = Kenvio to confirm.
  const PHASES = [
    ['Win work', [
      ['Enquiries & opportunities', 'Every enquiry logged, qualified and followed up.', ['Enquiry and qualification stages', 'Follow-ups due, surfaced with dates'], true, 'commercial', 'r14'],
      ['Surveys', 'Surveys sit in the same pipeline as the enquiry they came from.', ['Survey stage in the pipeline'], true, 'commercial', 'r14'],
      ['Estimating', "Estimates alongside everything else that's live.", ['Estimating stage in the pipeline'], true, 'commercial', 'r14'],
      ['Quotations', 'Quotes tracked from draft to decision, with validity watched.', ['Draft, awaiting decision, accepted, declined', 'Validity ending within 7 days, flagged'], true, 'commercial'],
      ['Tenders & contract award', 'Deadlines in view and outcomes tracked.', ['Tenders due in 14 days', 'Submitted, awaiting outcome', 'Award to handover, as a delivery stage'], true, 'commercial', 'r14'],
      ['Contract award', 'Won work moves into delivery.', ['Award to handover, as a delivery stage'], true, 'commercial', '!r14'],
    ]],
    ['Mobilise', [
      ['Mobilisation', 'From award to a mobilisation plan.', ['Mobilisation plans in progress', 'Plans with overdue items, flagged'], true, 'operations', 'r14'],
    ]],
    ['Deliver', [
      ['Projects, sites & jobs', 'Every record knows the work it belongs to.', ['Organisations, sites, projects and jobs', 'Projects needing attention', 'Active jobs'], true, 'operations'],
      ['Programme', 'The programme of works, and how far through you are.', ['Programme of works, % complete', F.dashboard ? 'Schedule and Connected Timeline' : 'Schedule'], true, 'operations'],
      ['Workforce & subcontractors', "Who's qualified to do what, today.", ['Workforce and competence', 'Inductions'], true, 'operations'],
      ['Documents, drawings & approvals', 'Held against the site or job, with recorded decisions.', ['Documents and bulk import', 'Drawings and RFIs', 'Approvals queue'], true, 'operations'],
      ['Health, safety & compliance', 'Built into the operation.', ['Risk, RAMS, permits, COSHH, toolbox talks', 'Inspections and temporary works', 'Safety holds and open actions'], true, 'safety'],
      ['Commercial performance', "What's been won and what you're owed.", ['Variations, orders and supplier invoices by job', 'Payment applications, budget and forecast margin', 'Invoices outstanding, with value', 'Quotations accepted'], true, 'commercial'],
    ]],
    ['Close', [
      ['Handover', 'The end of the delivery stage.', ['Award to handover, as a delivery stage'], true, 'commercial'],
      ['Final account', 'Close-out through to closure.', ['Close-out: final account to closure'], true, 'commercial'],
    ]],
  ];
  (() => {
    let n = 0; const root = $('#journey');
    PHASES.forEach(([phase, all]) => {
      const stages = all.filter((x) => flagOk(x[5]));
      if (!stages.length) return;
      const w = document.createElement('div'); w.className = 'phase';
      w.innerHTML = `<div class="ph-h"><b>${phase}</b><i></i></div><div class="journey"></div>`;
      const j = $('.journey', w);
      stages.forEach(([name, line, items, ok, to]) => {
        n++; const d = document.createElement('details'); d.className = 'stage' + (ok ? '' : ' c'); if (n === 1) d.open = true;
        d.innerHTML = `<summary><span class="n">${String(n).padStart(2, '0')}</span><b>${name}</b><i data-lucide="chevron-down"></i></summary><div class="body">${line}${items.length ? '<ul>' + items.map((x) => `<li>${x}</li>`).join('') + '</ul>' : '<br>'}${ok ? '<span class="tag">Seen in the Northgate demo</span>' : '<span class="tag c">Being confirmed by Kenvio</span>'}${ok && to ? `<button class="go" data-open="${to}">More →</button>` : ''}</div>`;
        j.appendChild(d);
      });
      root.appendChild(w);
    });
    root.addEventListener('toggle', (e) => { if (e.target.open) $$('details', root).forEach((o) => o !== e.target && (o.open = false)); }, true);
  })();

  // ---------- Sector journeys: "need" is about the work; "kenvio" only uses verified capabilities.
  const SECTORS = [
    {id: 'social', name: 'Social housing contractors', img: 's05.jpg', short: 'Every property a job, linked to its programme',
     say: 'In social housing, every property is its own job. <b>Kenvio keeps each one connected.</b>',
     flow: ['Enquiry or call-off', 'Survey', 'Quotation', 'Mobilise', 'Deliver by property', 'Handover', 'Final account'],
     need: ['Many properties under one programme', 'Named responsibility for every visit', 'Evidence ready for the client on the day', 'Resident safety controls in place'],
     kenvio: ['Each property set up as a job, linked to its site and project', 'Actions with owners and due dates for every visit', 'Competence records with expiry dates, so you know who is qualified', 'Documents, approvals and H&S records held against the property']},
    {id: 'planned', name: 'Planned maintenance', img: 's09.jpg', short: 'Programmes of work across many properties',
     say: "Planned maintenance is a programme, not a job. <b>Here's how it stays on track.</b>",
     flow: ['Tender', 'Contract award', 'Mobilisation plan', 'Programme of works', 'Jobs by property', 'Close-out'],
     need: ['Long programmes across many properties', 'Progress the client can see', 'Crews and subcontractors in the right place', 'Paperwork that keeps up with the work'],
     kenvio: F.r14 && F.dashboard ? ['Programme of works with progress shown as % complete', 'Mobilisation plans, with overdue items flagged', 'Every project worst first in the Control Room', "The Connected Timeline keeps a project's weeks in step"]
       : ['Programme of works with progress shown as % complete', 'Each property set up as a job, linked to its site and project', 'Projects needing attention flagged on the business overview', 'Actions with owners and due dates, and what is overdue']},
    {id: 'repairs', name: 'Responsive repairs', img: 's13-repairs.jpg', short: 'Many small jobs, fast',
     say: 'Responsive repairs means lots of small jobs, fast. <b>Nothing can fall through the cracks.</b>',
     flow: ['Job raised', 'Owner assigned', 'Attended', 'Evidence held', 'Closed'],
     need: ['High volumes of short jobs', 'Clear ownership and due dates', 'The right operative for the job', 'Evidence held against every property'],
     kenvio: ['Work raised as actions and jobs, with an owner and a due date', "One view of what's outstanding and overdue", 'Competence records with expiry dates', 'Documents held against the site or job']},
    {id: 'refurb', name: 'Refurbishment', img: 's02.jpg', short: 'Trades sequenced, decisions recorded',
     say: 'Refurbishment lives on sequencing and decisions. <b>Kenvio records both.</b>',
     flow: ['Survey', 'Estimate', 'Quotation', 'Award', 'Mobilise', 'Deliver', 'Handover'],
     need: ['Several trades sequenced through one property', 'Decisions agreed quickly', 'Drawings and RFIs answered on time', 'A clean handover'],
     kenvio: [F.r14 ? 'Survey, estimating and quotation in one pipeline' : 'Quotations tracked to a decision, with validity watched', F.r14 ? 'Drawings and RFIs alongside the job' : 'Variations raised against the job, with approvals in view', 'An approvals queue with recorded reasons', 'Handover and close-out in view']},
    {id: 'retrofit', name: 'Retrofit', img: 's10.jpg', short: 'Evidence held against every property',
     say: 'Retrofit is inspected hard. <b>The evidence has to be there on the day.</b>',
     flow: ['Assessment and survey', 'Measures quoted', 'Award', 'Install by property', 'Evidence', 'Handover'],
     need: ['Multiple measures on one property', 'Scheme and funder evidence for every property', 'Named responsibility for each measure', 'Resident safety controls'],
     kenvio: ['Every property a job, linked to its site and programme', 'Competence records with expiry dates', 'Documents and approvals held against the property', 'Toolbox talks and permit hand-back recorded against the property']},
    {id: 'established', name: 'Established contractors', img: 's11.jpg', short: 'Many projects, teams and subcontractors',
     say: "You've outgrown spreadsheets and group chats. <b>This is what replaces them.</b>",
     flow: ['Enquiry', 'Tender', 'Award', 'Mobilise', 'Deliver across sites', 'Final account'],
     need: ['Several projects, teams and subcontractors at once', 'One view for directors', 'Formal review and approval across teams', 'Commercial visibility without chasing'],
     kenvio: [F.r14 ? 'The whole pipeline and every live project on one screen' : 'Quotations and every live project on one screen', F.dashboard ? 'Control Room: every project, worst first' : 'Projects needing attention, flagged on the business overview', 'Author, reviewer and approver recorded on governed records', 'Invoices outstanding and quotations won, from the same records']},
  ];
  (() => {
    const grid = $('#secs'), pane = $('#pane');
    SECTORS.forEach((s) => {
      const b = document.createElement('button'); b.className = 'sec' + (s.img ? '' : ' slot'); b.dataset.open = 'sector-' + s.id;
      if (s.img) b.style.backgroundImage = `url(${A}${s.img})`;
      b.innerHTML = `${s.img ? '' : `<span class="sl">${s.slot}</span>`}<span class="arrow"><i data-lucide="arrow-right"></i></span><b>${s.name}</b><span>${s.short}</span>`;
      grid.appendChild(b);
      const sc = document.createElement('section'); sc.className = 'screen'; sc.dataset.screen = 'sector-' + s.id; sc.dataset.say = s.say;
      sc.innerHTML = `<div class="inner">${s.img ? `<div class="hero-img" style="background-image:url(${A}${s.img})"><h3>${s.name}</h3></div>` : `<div class="hero-img slot"><span class="sl">${s.slot}</span><h3>${s.name}</h3></div>`}
        <div class="flow">${s.flow.map((f, i) => (i ? '<i>›</i>' : '') + `<span>${f}</span>`).join('')}</div>
        <div class="g2"><div><div class="h3" style="margin-top:4px">What the work demands</div><div class="list">${s.need.map((x) => `<div class="row"><span class="ic"><i data-lucide="circle-dot"></i></span><div><span>${x}</span></div></div>`).join('')}</div></div>
        <div><div class="h3" style="margin-top:4px">How Kenvio connects it</div><div class="list">${s.kenvio.map((x) => `<div class="row"><span class="ic"><i data-lucide="link"></i></span><div><span style="color:var(--bone)">${x}</span></div></div>`).join('')}</div></div></div>
        <div class="next"><button class="btn" data-open="demo">See it on work like yours <i data-lucide="arrow-right"></i></button><button class="btn ghost" data-open="sectors">Other sectors</button></div></div>`;
      pane.appendChild(sc);
    });
  })();

  // ---------- Screen headers: back, Lucy's mini orb, and her line
  $$('.screen').forEach((s) => {
    const h = document.createElement('div'); h.className = 'shead';
    h.innerHTML = `<button class="back" aria-label="Back" data-back><i data-lucide="arrow-left"></i></button><div class="mini"><video src="${A}lucy-idle.mp4" muted loop playsinline preload="none" disablepictureinpicture></video></div><div class="say">${s.dataset.say}</div>`;
    $('.inner', s).prepend(h);
  });
  icons();

  // ---------- Navigation
  const wide = () => innerWidth > 960;
  const screens = () => Object.fromEntries($$('.screen').map((s) => [s.dataset.screen, s]));
  const film = $('#filmv');
  let current = 'home'; const trail = [];
  function open(name, opts = {}) {
    const all = screens();
    if (name === 'home' && wide()) name = 'journey';
    if (!all[name] && name !== 'home') return;
    if (!opts.back && current !== name) trail.push(current);
    Object.entries(all).forEach(([k, s]) => {
      const on = k === name; s.classList.toggle('on', on);
      $$('video', s).forEach((v) => { if (on && v.loop) { v.preload = 'auto'; v.play().catch(() => {}); } else if (!on) v.pause(); });
      if (on) s.scrollTop = 0;
    });
    $('#pane').scrollLeft = 0; $('.app').scrollLeft = 0;
    if (name === 'demos' && film) { film.preload = 'auto'; film.play().catch(() => {}); }
    $$('.tile').forEach((t) => t.classList.toggle('on', wide() && t.dataset.open === name));
    $$('.tabbar button').forEach((b) => b.classList.toggle('on', b.dataset.open === name || (name === 'home' && b.dataset.open === 'home')));
    current = name; makeRoom();
    if (!opts.fromTour) { tourAway(name); closeEndCard(); }
    if (!opts.silent && all[name] && hearing) speak(all[name].dataset.say.replace(/<[^>]+>/g, ''));
    try { history.replaceState(history.state, '', location.pathname + location.search + (name === 'home' ? '' : '#' + name)); } catch (e) { /* ignore */ }
  }
  root.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="/"]');
    if (a && navigate && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); navigate(a.getAttribute('href')); return; }
    const t = e.target.closest('[data-open]'); if (t) { closeSheet(); open(t.dataset.open); return; }
    if (e.target.closest('[data-back]')) { open(trail.pop() || 'home', {back: true}); return; }
    if (e.target.closest('[data-ask]')) { openSheet(); return; }
    const z = e.target.closest('[data-zoom]'); if (z) openLightbox(z.dataset.zoom, z.dataset.zoomTitle);
  }, {signal});

  // ---------- Lucy speaks: always typed; voiced when "Hear Lucy" is on and her recorded line exists.
  // Approved recordings are listed in media.js (VOICE); none yet, so Hear Lucy stays hidden.
  const greet = $('#greet'), orb = $('#orb'), bubble = $('#bubble');
  let typing = 0, hearing = false, audio = null;
  function say(text) {
    clearTimeout(typing); let k = 0; orb.classList.add('talk'); bubble.classList.add('talk'); $('#ghost').textContent = text;
    (function step() {
      greet.textContent = text.slice(0, ++k);
      if (k < text.length) typing = setTimeout(step, /[.,:?]/.test(text[k - 1]) ? 180 : 18);
      else { orb.classList.remove('talk'); bubble.classList.remove('talk'); }
    })();
    if (hearing) speak(text);
  }
  function speak(text) {
    const key = Object.keys(VOICE).find((k) => VOICE[k] === text);
    if (audio) audio.pause();
    if (key) { audio = new Audio(`${VOICE_BASE}${key}.mp3`); audio.play().catch(() => {}); }
  }
  function toast(msg, ms = 4400) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), ms); }
  $('#hear').onclick = () => {
    hearing = !hearing; const h = $('#hear'); h.classList.toggle('on', hearing); h.setAttribute('aria-pressed', hearing);
    h.querySelector('svg, i').outerHTML = `<i data-lucide="${hearing ? 'volume-2' : 'volume-x'}"></i>`; icons();
    if (hearing) toast('Lucy will speak as you go.');
    else if (audio) audio.pause();
  };

  const hr = new Date().getHours(), tod = hr < 12 ? 'morning' : hr < 18 ? 'afternoon' : 'evening';
  const HELLO = `Good ${tod}. I'm Lucy. I connect everything happening across your business, from the first enquiry to final account. Shall I show you round?`;
  const ROLES = {
    owner: [F.r14 ? "Then you'll want the whole picture: pipeline, live projects and what you're owed, on one screen." : "Then you'll want the whole picture: quotations, live projects and what you're owed, on one screen.", ['journey', 'commercial', 'benefits'], 'owner'],
    ops: [F.dashboard ? "Then let's start with what needs attention: every project, worst first, and who owns each action." : "Then let's start with what needs attention: the projects flagged, and who owns each action.", ['operations', 'benefits', 'journey'], 'ops'],
    commercial: [F.r14 ? "Then let's follow the money: enquiries and tenders, through quotations, to final account." : "Then let's follow the money: quotations, then variations and payment applications, to final account.", ['commercial', 'benefits', 'tier'], 'commercial'],
    pm: [F.dashboard ? "Then you'll like Lucy's Brief and the Connected Timeline. Your projects, in step." : "Then you'll like Lucy's Brief and the programme of works. Your projects, in step.", ['operations', 'benefits', 'demos'], 'pm'],
    site: ["Then let's look at today: jobs, overdue actions, inductions and permits on your site.", ['operations', 'safety', 'benefits'], 'site'],
    hs: ["Then you'll want the depth: risk, RAMS, permits, competence and the approval history behind them.", ['safety', 'benefits', 'lucy'], 'hs'],
  };
  $$('#roles .chip').forEach((c) => c.onclick = () => {
    const [line, rec, panel] = ROLES[c.dataset.role];
    $$('#roles .chip').forEach((o) => o.classList.toggle('on', o === c));
    $$('.tile').forEach((t) => t.classList.toggle('recd', rec.includes(t.dataset.open)));
    showPanel(panel); say(line);
    if (wide()) open('benefits', {silent: true});
  });
  say(HELLO);

  // ---------- Northgate figures count up once (fictional demo data, no live connection)
  (() => {
    const els = $$('#pulse b'), t0 = performance.now(), D = 1600;
    (function tick(now) {
      const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3);
      els.forEach((el) => { el.textContent = (el.dataset.p || '') + Math.round(+el.dataset.n * e).toLocaleString('en-GB'); });
      if (p < 1 && alive) requestAnimationFrame(tick);
    })(t0);
  })();

  // ---------- Why Kenvio arc
  const beats = $$('.beat'), arc = $('#arc'), names = $('#arcnames'); let beat = 0;
  beats.forEach((b, i) => { const x = document.createElement('button'); x.setAttribute('aria-label', b.dataset.beat); x.onclick = () => showBeat(i); arc.appendChild(x); const s = document.createElement('span'); s.textContent = b.dataset.beat; names.appendChild(s); });
  function showBeat(i) {
    beat = (i + beats.length) % beats.length;
    beats.forEach((b, k) => b.classList.toggle('on', k === beat));
    [...arc.children].forEach((x, k) => x.classList.toggle('on', k <= beat));
    [...names.children].forEach((x, k) => x.classList.toggle('on', k === beat));
    $('#arcnext').innerHTML = beat === beats.length - 1 ? 'Start again <i data-lucide="rotate-ccw"></i>' : 'Next <i data-lucide="arrow-right"></i>'; icons();
  }
  $('#arcnext').onclick = () => showBeat(beat + 1); showBeat(0);

  // ---------- Benefits tabs
  $$('#btabs .chip').forEach((c) => c.onclick = () => showPanel(c.dataset.p));
  function showPanel(p) { $$('#btabs .chip').forEach((c) => c.classList.toggle('on', c.dataset.p === p)); $$('.panel').forEach((x) => x.classList.toggle('on', x.dataset.p === p)); }

  // ---------- Find your tier (indicative; Kenvio to confirm pricing and criteria)
  const answers = [null, null, null];
  $$('[data-q]').forEach((g) => $$('.chip', g).forEach((c) => c.onclick = () => {
    $$('.chip', g).forEach((o) => o.classList.toggle('on', o === c)); answers[+g.dataset.q] = +c.dataset.v; recommend();
  }));
  function recommend() {
    if (answers.includes(null)) return;
    const [p, a, e] = answers, sum = p + a + e;
    const t = p === 3 ? 'enterprise' : sum <= 1 ? 'core' : sum <= 3 ? 'growth' : 'business';
    const WHY = {core: 'a single operation or a few live projects', growth: 'several projects and sites running at once', business: 'several teams, formal approvals and routine scrutiny', enterprise: 'several companies or regions'};
    $$('.tier').forEach((x) => x.classList.toggle('rec', x.dataset.t === t));
    const r = $('#tierres'); r.innerHTML = `<b>Lucy suggests ${t[0].toUpperCase() + t.slice(1)}</b><br><span style="color:var(--mute)">It's built for ${WHY[t]}. Kenvio will confirm the right fit with you before you commit to anything.</span>`; r.classList.add('on');
  }

  // ---------- Ask Lucy: a controlled website guide, separate from the platform's Lucy.
  // Every answer is drawn from approved Kenvio information; anything else goes to a demo.
  const KB = [
    {k: ['guarantee', 'guaranteed', 'promise', 'discount', 'free trial', 'trial period', 'refund', 'contract length', 'cancel'], a: "I can't make promises or offers on Kenvio's behalf here. The team can talk through terms properly in a 20-minute demo.", to: 'demo', label: 'Book a demo'},
    {k: ['security', 'secure', 'gdpr', 'data protection', 'where is my data', 'hosting', 'iso 27001', 'cyber essentials', 'integrate', 'integration', 'integrations', 'api', 'xero', 'sage', 'quickbooks', 'set up', 'setup', 'onboarding', 'how long', 'migrate', 'migration'], a: "That's one for the Kenvio team rather than me. I only answer from approved Kenvio information, so I won't guess. Ask it in a 20-minute demo and you'll get a proper answer.", to: 'demo', label: 'Book a demo'},
    {k: ['site manager', 'site managers', 'on site', 'supervisor'], a: 'For site managers: active jobs, overdue actions, inductions, toolbox talks and permits, with what needs you today in Lucy\'s Brief.', to: 'benefits', label: "What you'll see"},
    {k: ['h&s manager', 'health and safety manager', 'safety manager', 'h&s professional', 'safety advisor', 'safety adviser', 'shes', 'sheq'], a: 'For H&S professionals: governed risk assessments, COSHH, RAMS, permits, competence, emergency arrangements and the approval history behind every record.', to: 'safety', label: 'Health & safety'},
    {k: ['operations', 'operational', 'delivery', 'deliver'], a: 'Operations covers projects, sites and jobs, the programme of works, mobilisation, people and documents, with every project shown worst first.', to: 'operations', label: 'Operations', needs: 'r14 dashboard'},
    {k: ['operations', 'operational', 'delivery', 'deliver'], a: 'Operations covers projects, sites and jobs, the programme of works, people and documents, run through actions with owners and due dates, with projects needing attention flagged.', to: 'operations', label: 'Operations', until: 'r14 dashboard'},
    {k: ['mobile', 'phone', 'on the go', 'field'], a: 'Kenvio includes field working from site. For the specifics of mobile use, the team will show you in a demo.', to: 'platform', label: 'The platform'},
    {k: ['import', 'bulk import', 'existing documents', 'upload'], a: 'Documents can be brought in with bulk import and held against the site or job.', to: 'operations', label: 'Operations'},
    {k: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'thanks', 'thank you'], a: 'Hello! Ask me about winning work, delivery, commercial, health and safety, pricing or your sector, or tap Show me round for the tour.', to: 'journey', label: 'Start with the journey'},
    {k: ['what is kenvio', 'what does kenvio do', 'about kenvio', 'what is it', 'overview', 'what do you do'], a: 'Kenvio is the operational control platform for UK contractors: one connected business, from the first enquiry to final account. Projects, people, documents, approvals, commercial and health and safety in one system.', to: 'how', label: 'Why Kenvio'},
    {k: ['only for safety', 'just for safety', 'only for h&s', 'just for h&s', 'only safety managers', 'health and safety software', 'just health and safety', 'only health and safety', 'h&s software', 'h&s platform', 'just safety', 'only safety', 'just h&s', 'compliance software', 'safety software'], a: "Health and safety is built in, but it's one part of the platform. Kenvio runs the whole operation: winning work, delivery, people, documents, commercial and close-out.", to: 'journey', label: 'The whole journey'},
    {k: ['tender', 'tenders', 'bid', 'bids', 'framework'], a: 'Tenders sit in your pipeline: tenders due in the next 14 days are surfaced, and submitted tenders are tracked while you wait for the outcome.', to: 'commercial', label: 'Commercial', needs: 'r14'},
    {k: ['tender', 'tenders', 'bid', 'bids', 'framework', 'estimate', 'estimating', 'estimates', 'survey', 'surveys', 'enquiry', 'enquiries', 'leads', 'pipeline', 'opportunities', 'follow up', 'follow-up', 'win work', 'winning work'], a: "Today Kenvio tracks quotations from draft to a client's decision, with validity watched. How enquiries, surveys and tenders fit your process is best talked through with the team in a 20-minute demo.", to: 'demo', label: 'Book a demo', needs: '!r14'},
    {k: ['quote', 'quotes', 'quotation', 'quotations'], a: 'Quotations are tracked from draft to decision (awaiting, accepted, declined), and any whose validity ends within 7 days are flagged.', to: 'commercial', label: 'Commercial'},
    {k: ['estimate', 'estimating', 'estimates'], a: "Estimating is a stage of the same pipeline as enquiries, surveys and quotations, so you can see everything that's live in one place.", to: 'commercial', label: 'Commercial', needs: 'r14'},
    {k: ['survey', 'surveys'], a: 'Surveys are a stage in the pipeline, linked to the enquiry they came from.', to: 'commercial', label: 'Commercial', needs: 'r14'},
    {k: ['enquiry', 'enquiries', 'leads', 'pipeline', 'opportunities', 'follow up', 'follow-up', 'win work', 'winning work'], a: 'Every enquiry is logged and moved through qualification, survey, estimating, quotation and negotiation, with follow-ups due surfaced.', to: 'commercial', label: 'Commercial', needs: 'r14'},
    {k: ['project', 'projects', 'sites', 'jobs', 'job'], a: 'Organisations, sites, projects and jobs sit in one structure, so every record knows the work it belongs to. The Control Room shows every project, worst first.', to: 'operations', label: 'Operations', needs: 'dashboard'},
    {k: ['project', 'projects', 'sites', 'jobs', 'job'], a: 'Organisations, sites, projects and jobs sit in one structure, so every record knows the work it belongs to. Projects needing attention are flagged on the business overview.', to: 'operations', label: 'Operations', needs: '!dashboard'},
    {k: ['programme', 'schedule', 'planning', 'timeline', 'progress'], a: "The programme of works shows how far through you are, and the Connected Timeline keeps a project's weeks in step.", to: 'operations', label: 'Operations', needs: 'dashboard'},
    {k: ['programme', 'schedule', 'planning', 'timeline', 'progress'], a: 'The programme of works shows how far through you are, task by task, with schedules alongside.', to: 'operations', label: 'Operations', needs: '!dashboard'},
    {k: ['mobilise', 'mobilisation', 'start on site'], a: 'After award, work moves into a mobilisation plan, and plans with overdue items are flagged.', to: 'operations', label: 'Operations', needs: 'r14'},
    {k: ['commercial', 'invoice', 'invoices', 'money', 'owed', 'cash', 'final account', 'valuation', 'variation', 'variations', 'purchase order', 'purchase orders', 'payment application', 'payment applications', 'margin', 'budget'], a: "Commercial shows what's been quoted, won and what's outstanding, with invoices outstanding and their value. On each job: variations, purchase orders, supplier invoices, payment applications, budget and forecast margin, through to final account.", to: 'commercial', label: 'Commercial'},
    {k: ['subcontractor', 'subcontractors', 'workforce', 'operatives', 'competence', 'qualified', 'tickets', 'cscs', 'induction', 'inductions'], a: "Competence requirements and evidence carry expiry dates, so you know who's qualified to do what, today. Inductions are held in the platform too.", to: 'operations', label: 'Operations'},
    {k: ['document', 'documents', 'drawings', 'rfi', 'rfis', 'files', 'evidence'], a: 'Documents with expiry dates and bulk import, drawings and RFIs, all held against the site or job.', to: 'operations', label: 'Operations'},
    {k: ['approval', 'approvals', 'sign off', 'sign-off', 'audit trail', 'history'], a: 'An approvals queue records the reason for every decision, and governed records show who drafted, reviewed and approved them, and when.', to: 'safety', label: 'Health & safety depth'},
    {k: ['rams', 'risk assessment', 'risk assessments', 'method statement', 'coshh', 'hazard'], a: 'Risk assessments and COSHH come from a reusable hazard library, with method statements and RAMS packs. I can help get a first draft down in the platform; a competent person always approves.', to: 'safety', label: 'Health & safety'},
    {k: ['permit', 'permits', 'hot works', 'hand back', 'hand-back'], a: 'Permits and permit templates: issue, extend, suspend, and hand-back with the completion state recorded.', to: 'safety', label: 'Health & safety'},
    {k: ['inspection', 'inspections', 'temporary works'], a: 'Inspections are recorded against the site or job and raise actions with owners. Temporary works are held against the job, alongside the rest of its safety records.', to: 'safety', label: 'Health & safety'},
    {k: ['toolbox', 'emergency', 'muster', 'first aid', 'fire'], a: 'Toolbox talks with attendance, and emergency arrangements (muster, first aid, fire and rescue) with review and test dates tracked.', to: 'safety', label: 'Health & safety'},
    {k: ['safety', 'health and safety', 'h&s', 'compliance'], a: 'Health and safety is governed the same way as everything else: risk, RAMS, permits, COSHH, competence, toolbox talks, emergency arrangements and safety holds.', to: 'safety', label: 'Health & safety'},
    {k: ['lucy', 'ai', 'assistant', 'artificial intelligence'], a: "In the platform, Lucy connects what's happening, briefs you on what needs attention and helps get first drafts down. She never approves or signs anything off. People stay in control.", to: 'lucy', label: 'Meet Lucy'},
    {k: ['can lucy approve', 'lucy approve', 'approve my', 'sign off my', 'approve', 'decide', 'replace', 'certify'], a: "No. Lucy doesn't approve, certify or sign anything off, and she doesn't replace a competent person. People stay in control. Always.", to: 'lucy', label: 'Meet Lucy'},
    {k: ['price', 'pricing', 'cost', 'costs', 'how much', 'subscription', 'monthly', 'per month', 'tier', 'tiers', 'plan', 'plans'], a: "Kenvio is priced per organisation, per month. Standard packages start from £149 a month, and every package is the whole platform, Lucy included. For founding companies there's a 90-day Founder Pilot: £495 set-up, £395 a month. The team confirms the right package with you in a demo.", to: 'tier', label: 'Find your tier'},
    {k: ['demo', 'demonstration', 'see it', 'trial', 'book'], a: 'A 20-minute demo on a business like yours, with no obligation and an honest answer on which package fits.', to: 'demo', label: 'Book a demo'},
    {k: ['social housing', 'housing association', 'registered provider', 'council'], a: 'In social housing every property can be its own job, linked to its site and programme, with competence, documents and H&S records held against it.', to: 'sector-social', label: 'Social housing'},
    {k: ['planned maintenance', 'planned works', 'ppm'], a: F.r14 && F.dashboard ? 'For planned maintenance, the programme of works, mobilisation plans and the Control Room keep long programmes across many properties on track.' : 'For planned maintenance, the programme of works shows progress across many properties, with each property a job and projects needing attention flagged.', to: 'sector-planned', label: 'Planned maintenance'},
    {k: ['responsive', 'repairs', 'reactive', 'call out', 'call-out'], a: "For responsive repairs, work is raised as jobs and actions with an owner and a due date, with one view of what's outstanding.", to: 'sector-repairs', label: 'Responsive repairs'},
    {k: ['refurbishment', 'refurb', 'fit out', 'fit-out'], a: F.r14 ? 'For refurbishment, survey, estimating and quotation sit in one pipeline, with drawings, RFIs and recorded approvals alongside the job.' : 'For refurbishment, quotations are tracked to a decision, with variations, drawings, RFIs and recorded approvals alongside the job.', to: 'sector-refurb', label: 'Refurbishment'},
    {k: ['retrofit', 'pas 2035', 'pas2035', 'trustmark', 'eco4', 'shdf', 'insulation'], a: 'For retrofit, every property can be a job, with competence records, documents, approvals, toolbox talks and permit hand-back held against it. Kenvio holds the evidence; it does not certify PAS 2035, TrustMark or funder compliance.', to: 'sector-retrofit', label: 'Retrofit'},
    {k: ['sector', 'sectors', 'who is it for', 'industries', 'contractor', 'contractors'], a: 'Kenvio is built for UK contractors: social housing, planned maintenance, responsive repairs, refurbishment, retrofit and established contractors running many projects.', to: 'sectors', label: 'Your sector'},
    {k: ['video', 'film', 'watch', 'screens', 'screenshots', 'see the platform'], a: "Here are real screens from the Northgate demo company. Tap any screen to see it full size, or book a 20-minute demo to see it live.", to: 'demos', label: 'Watch & see'},
    {k: ['support', 'consultancy', 'consultant'], a: 'Hands-on H&S support and consultancy are available separately from the software, scoped and quoted for your operation.', to: 'safety', label: 'Health & safety'},
  ].filter((e) => flagOk(e.needs) && !(e.until && flagOk(e.until)));
  const UNKNOWN = "That's one I can't answer here yet. I only answer from approved Kenvio information, so the best place for that is a 20-minute demo, where the team can answer it properly.";
  const SUGGEST = [F.r14 ? 'Do you do tenders?' : 'How are quotes tracked?', 'Is it just H&S software?', 'How much does it cost?', 'For site managers', 'Planned maintenance', 'What does Lucy do?'];
  const norm = (s) => ' ' + s.toLowerCase().replace(/[^a-z0-9&\s-]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  function answer(q) {
    const t = norm(q); let best = null, score = 0;
    // The longest matching phrase wins, so "just health and safety software" beats plain "safety".
    KB.forEach((e) => { let sc = 0; e.k.forEach((k) => { const w = t.includes(' ' + k + ' ') ? k.split(' ').length * 2 + 1 : t.includes(' ' + k) ? 1 : 0; sc = Math.max(sc, w); }); if (sc > score) { score = sc; best = e; } });
    return score ? best : null;
  }
  const msgs = $('#msgs');
  function addMsg(text, who, to, label) {
    const m = document.createElement('div'); m.className = 'm ' + who; m.textContent = text;
    if (to) { const b = document.createElement('button'); b.className = 'take'; b.type = 'button'; b.dataset.open = to; b.innerHTML = `${label} <i data-lucide="arrow-right"></i>`; m.appendChild(document.createElement('br')); m.appendChild(b); }
    msgs.appendChild(m); icons(); msgs.scrollTop = msgs.scrollHeight;
  }
  function ask(q) {
    q = q.trim(); if (!q) return; openSheet(); addMsg(q, 'u');
    const r = answer(q);
    setTimeout(() => { if (r) { addMsg(r.a, 'l', r.to, r.label); if (hearing) speak(r.a); } else addMsg(UNKNOWN, 'l', 'demo', 'Book a demo'); }, 380);
  }
  $('#sugg').innerHTML = SUGGEST.map((s) => `<button class="chip" type="button">${s}</button>`).join('');
  $$('#sugg .chip').forEach((c) => c.onclick = () => ask(c.textContent));
  $('#homeask').onsubmit = (e) => { e.preventDefault(); ask($('#homeq').value); $('#homeq').value = ''; };
  $('#sheetask').onsubmit = (e) => { e.preventDefault(); ask($('#sheetq').value); $('#sheetq').value = ''; };
  let greeted = false;
  function openSheet() {
    pauseTour(); endCard.classList.remove('on');
    const s = $('#sheet'); s.classList.add('on'); $$('video', s).forEach((v) => { v.preload = 'auto'; v.play().catch(() => {}); });
    if (!greeted) { greeted = true; addMsg("Ask me anything about Kenvio. I'll answer from approved Kenvio information and take you to the right place.", 'l'); }
  }
  function closeSheet() { $('#sheet').classList.remove('on'); }
  $('#sheetx').onclick = closeSheet;

  // ---------- Full-size real screens
  function openLightbox(src, title) { $('#lbimg').src = src; $('#lbimg').alt = title || 'Kenvio screen'; $('#lbtitle').textContent = title || ''; const lb = $('#lightbox'); lb.classList.toggle('zoomed', innerWidth < 700); lb.classList.add('on'); }  // phones open zoomed so the text is readable
  $('#lbx').onclick = () => $('#lightbox').classList.remove('on');
  $('#lbzoom').onclick = () => $('#lightbox').classList.toggle('zoomed');
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { $('#lightbox').classList.remove('on'); closeSheet(); endTour(); } }, {signal});

  // ---------- Guided tour: Lucy shows you round. Her words appear where she's pointing; the controls stay small.
  const TOURS = {
    intro: [
      ['journey', 'Kenvio connects your whole business, from first enquiry to final account.', '#journey .phase'],
      ['commercial', 'Win work in one pipeline: enquiries, surveys, estimates, quotes and tenders.', '#pipe', 'r14'],
      ['commercial', "Quotes tracked to a decision, then every job's commercial control.", '#job-commercial', '!r14'],
      ['operations', F.dashboard ? 'Then deliver it, with every project shown worst first.' : 'Then deliver it, with the projects that need you flagged.', '#ops-stat'],
      ['safety', 'Health and safety sits in the same system, governed the same way.', '#hs-stat'],
      ['demos', "And this is the real thing. Tap any screen to look closer.", '.shot'],
    ],
    commercial: [
      ['commercial', F.r14 ? "Open enquiries, quotes won, and what you're owed, at a glance." : "Quotes awaiting a decision, quotes won, and what you're owed, at a glance.", '#com-stat'],
      ['commercial', 'Every stage of winning work, in one pipeline.', '#pipe', 'r14'],
      ['commercial', 'Quotes tracked to a decision, with validity watched.', '#quotes'],
      ['commercial', 'Variations, orders, payment applications and forecast margin, job by job.', '#job-commercial'],
      ['commercial', "Tender deadlines in view before they're urgent.", '#tenders', 'r14'],
      ['commercial', 'Then invoices, close-out and final account.', '#invoices'],
    ],
    operations: [
      ['operations', 'Live projects, active jobs, and the ones that need you.', '#ops-stat'],
      ['operations', F.dashboard ? "The Control Room, Lucy's Brief and the Connected Timeline." : "Lucy's Brief, the business overview and the projects needing attention.", '#ops-control'],
      ['operations', F.r14 ? 'Projects, programme and mobilisation, run through owned actions.' : 'Projects, programme and commercial control, run through owned actions.', '#ops-programme'],
      ['operations', 'And the people and paperwork behind every job.', '#ops-people'],
    ],
    safety: [
      ['safety', F.dashboard ? 'Holds, open actions and overdue reviews, in plain sight.' : "Holds, open actions and what's overdue, in plain sight.", '#hs-stat'],
      ['safety', 'Risk assessments and RAMS, built from your hazard library.', '#hs-risk'],
      ['safety', 'Permits from issue to hand-back, safety holds, inspections and temporary works.', '#hs-permits'],
      ['safety', "Competence, inductions and toolbox talks: who's fit to work, today.", '#hs-people'],
      ['safety', 'And the approval history that proves it. People approve. Always.', '#hs-assure'],
    ],
  };
  const DIVES = [['commercial', 'Commercial'], ['operations', 'Operations'], ['safety', 'Health & safety']];
  const tour = {name: null, i: -1, paused: false, away: false, start: 0, dur: 0, p: 0, raf: 0, typing: 0};
  const bar = $('#tourbar'), endCard = $('#tourendcard');
  Object.keys(TOURS).forEach((k) => { TOURS[k] = TOURS[k].filter((s) => flagOk(s[3])); });
  const steps = () => TOURS[tour.name] || [];
  // The part of the screen nothing sits on top of: below the top bar (and Lucy's pinned line while
  // touring), above the tab bar, tour controls and end card. Uses layout positions, not mid-animation ones.
  function freeBand(screen) {
    const shown = (e) => e && getComputedStyle(e).display !== 'none' && (e.classList.contains('on') || !['tourbar', 'tourendcard'].includes(e.id));
    const sr = $('#pane').getBoundingClientRect();  // the pane, not the screen: screens slide in on phones
    let top = $('.topbar').offsetHeight;
    const sh = $('.shead', screen); if (root.classList.contains('touring') && !tour.away && sh) top += sh.offsetHeight;
    let bottom = innerHeight;
    [$('#tabbar'), bar, endCard].forEach((e) => {
      if (!shown(e)) return;
      const left = e.offsetLeft, right = left + e.offsetWidth;
      if (e !== $('#tabbar') && (right < sr.left || left > sr.right)) return;
      bottom = Math.min(bottom, innerHeight - (parseFloat(getComputedStyle(e).bottom) || 0) - e.offsetHeight);
    });
    return {top: top + 8, bottom: bottom - 10};
  }
  // Room at the foot of every screen so the last block can always scroll clear of whatever sits at the bottom.
  function makeRoom() {
    const s = $('.screen.on') || $('.screen'); const b = freeBand(s);
    root.style.setProperty('--clear', Math.max(40, innerHeight - b.bottom + 24) + 'px');
  }
  // Scroll only the screen itself (scrollIntoView would also nudge the sliding panels sideways).
  // Short blocks sit in the middle of the free band; tall ones start at its top, never under Lucy's line.
  function centreIn(screen, el) {
    makeRoom();
    const b = freeBand(screen), h = b.bottom - b.top, r = el.getBoundingClientRect();
    const want = r.height <= h ? b.top + (h - r.height) / 2 : b.top;
    screen.scrollTo({top: Math.max(0, screen.scrollTop + r.top - want), behavior: 'smooth'});
  }
  function clearSpot() { $$('.spot').forEach((e) => e.classList.remove('spot')); }
  function restoreSays() { $$('.screen').forEach((sc) => { const say = $('.shead .say', sc); if (say && sc.dataset.say) { say.innerHTML = sc.dataset.say; say.classList.remove('typing'); } }); }
  function tourSay(screenName, text) {
    const say = $(`.screen[data-screen="${screenName}"] .shead .say`); if (!say) return;
    // The full line reserves its space first, so the pinned header never grows while she types.
    clearTimeout(tour.typing); let k = 0; say.classList.add('typing');
    say.innerHTML = '<span class="say-wrap"><span class="sizer"></span><span class="typed"></span></span>';
    $('.sizer', say).textContent = text; const typed = $('.typed', say);
    (function t() { typed.textContent = text.slice(0, ++k); if (k < text.length) tour.typing = setTimeout(t, 14); else say.classList.remove('typing'); })();
  }
  function renderDots() {
    $('#tourdots').innerHTML = steps().map((_, k) => `<i class="${k === tour.i ? 'on' : k < tour.i ? 'done' : ''}"></i>`).join('');
  }
  function tourStop(i) {
    const list = steps();
    if (i < 0) i = 0;
    if (i >= list.length) { finishTour(); return; }
    tour.i = i; tour.away = false; bar.classList.remove('away'); root.classList.remove('tour-away'); endCard.classList.remove('on');
    const [scr, line, sel] = list[i];
    restoreSays(); clearSpot();
    open(scr, {silent: true, fromTour: true});
    tourSay(scr, line);
    const target = sel && $(`.screen[data-screen="${scr}"] ${sel}`);
    if (target) { target.classList.add('spot'); setTimeout(() => { if (alive) centreIn($(`.screen[data-screen="${scr}"]`), target); }, 60); }
    else makeRoom();
    if (hearing) speak(line);
    tour.dur = Math.min(7000, Math.max(3800, line.split(' ').length * 320 + 1400));
    tour.start = performance.now(); tour.p = 0; tour.paused = false; setPauseIcon(); renderDots();
  }
  function tick(now) {
    if (!tour.name) return;
    if (!tour.paused && !tour.away) { tour.p = Math.min(1, (now - tour.start) / tour.dur); if (tour.p >= 1) tourStop(tour.i + 1); }
    tour.raf = requestAnimationFrame(tick);
  }
  function startTour(name = 'intro') {
    closeSheet(); endCard.classList.remove('on');
    tour.name = name; root.classList.add('touring'); bar.classList.add('on');
    $$('video', bar).forEach((v) => { v.preload = 'auto'; v.play().catch(() => {}); });
    if (name === 'intro' && !wide()) say('Let me show you round. It only takes a minute.');
    tourStop(0); cancelAnimationFrame(tour.raf); tour.raf = requestAnimationFrame(tick);
  }
  function finishTour() {
    const was = tour.name, last = $('.spot'); stopTour(false);
    $('#deepdives').innerHTML = DIVES.filter(([k]) => k !== was).map(([k, l]) => `<button class="chip" type="button" data-dive="${k}">${l}</button>`).join('') + '<button class="chip" type="button" data-open="sectors">Your sector</button>';
    $('b', endCard).textContent = was === 'intro' ? "That's Kenvio in a minute." : 'Want to look at another area?';
    $('p', endCard).textContent = was === 'intro' ? 'Take a closer look at commercial, operations or health and safety:' : 'Take a closer look at another area:';
    endCard.classList.add('on');
    // Keep what she finished on in view above the card.
    const sc = $('.screen.on'); if (sc && last) requestAnimationFrame(() => centreIn(sc, last)); else makeRoom();
  }
  function closeEndCard() { if (endCard.classList.contains('on')) { endCard.classList.remove('on'); makeRoom(); } }
  function stopTour(hideCard = true) {
    if (!tour.name) return; tour.name = null; tour.i = -1; clearTimeout(tour.typing);
    root.classList.remove('touring', 'tour-away'); bar.classList.remove('on', 'away'); cancelAnimationFrame(tour.raf);
    clearSpot(); restoreSays(); if (hideCard) endCard.classList.remove('on'); makeRoom();
  }
  function endTour() { stopTour(true); endCard.classList.remove('on'); }
  function setPauseIcon() { $('#tourpause').innerHTML = `<i data-lucide="${tour.paused ? 'play' : 'pause'}"></i>`; $('#tourpause').setAttribute('aria-label', tour.paused ? 'Resume' : 'Pause'); icons(); }
  function pauseTour() { if (tour.name && !tour.paused) { tour.paused = true; setPauseIcon(); } }
  $('#tourgo').onclick = () => startTour('intro');
  $('#tourpause').onclick = () => { if (tour.paused) tour.start = performance.now() - tour.p * tour.dur; tour.paused = !tour.paused; setPauseIcon(); };
  $('#tournext').onclick = () => tourStop(tour.i + 1);
  $('#tourprev').onclick = () => tourStop(tour.i - 1);
  $('#tourend').onclick = endTour;
  $('#endx').onclick = closeEndCard;
  $('#tourresume').onclick = () => tourStop(tour.i);
  root.addEventListener('click', (e) => { const d = e.target.closest('[data-dive]'); if (d) startTour(d.dataset.dive); }, {signal});
  // Exploring pauses the tour; going somewhere else keeps your place with "Back to tour".
  $('#pane').addEventListener('pointerdown', pauseTour);
  $('#home').addEventListener('pointerdown', (e) => { if (!e.target.closest('#tourgo')) pauseTour(); });
  function tourAway(name) { if (tour.name && name !== steps()[tour.i]?.[0]) { tour.away = true; tour.paused = true; bar.classList.add('away'); root.classList.add('tour-away'); clearSpot(); restoreSays(); setPauseIcon(); requestAnimationFrame(makeRoom); } }

  // ---------- Film: muted until asked, no controls
  $$('video').forEach((v) => { if (v.loop || v === film) { v.muted = true; v.setAttribute('muted', ''); } });
  const sound = $('#sound');
  if (sound) sound.onclick = () => {
    film.muted = !film.muted; if (!film.muted) { film.currentTime = 0; film.play().catch(() => {}); }
    $('span', sound).textContent = film.muted ? 'Sound on' : 'Sound off';
    sound.querySelector('svg, i').outerHTML = `<i data-lucide="${film.muted ? 'volume-x' : 'volume-2'}"></i>`; icons();
  };

  const start = location.hash.slice(1);
  open(screens()[start] ? start : 'home', {silent: true});
  addEventListener('resize', () => { if (wide() && current === 'home') open('journey', {silent: true}); makeRoom(); }, {signal});
  makeRoom();

  return () => {
    alive = false; ac.abort();
    cancelAnimationFrame(tour.raf); clearTimeout(typing); clearTimeout(tour.typing); clearTimeout(toast.t);
    if (audio) audio.pause();
    root.querySelectorAll('video').forEach((v) => v.pause());
    root.classList.remove('touring', 'tour-away');
    root.innerHTML = '';
  };
}
