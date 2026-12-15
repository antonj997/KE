/* Kragsta Elektriska – prototyp. Data sparas i webbläsarens localStorage; inget skickas till någon server. */
const ICONS = {
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  jobs:'<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v3h4v-3"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2"/>',
  invoice:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-3-2-4 2-4-2-3 2V4a1 1 0 0 1 1-1ZM9 8h6M9 12h6M9 16h3"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 11h18M8 15h2M14 15h2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrow:'<path d="M5 12h14m-5-5 5 5-5 5"/>', back:'<path d="M19 12H5m5-5-5 5 5 5"/>',
  upRight:'<path d="M6 18 18 6M6 6h12v12"/>',chevron:'<path d="m9 5 7 7-7 7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  phone:'<path d="m5 3 4 1 1 5-3 2a15 15 0 0 0 6 6l2-3 5 1 1 4c0 2-3 3-5 2C9 19 5 15 3 8 2 6 3 3 5 3Z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>',
  check:'<path d="m5 12 4 4L19 6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
  warning:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17h.01"/>',
  play:'<path d="m8 4 12 8-12 8Z"/>',pause:'<path d="M8 5v14M16 5v14"/>',
  box:'<path d="m12 3 9 5v9l-9 5-9-5V8ZM3 8l9 5 9-5M12 13v9M7.5 5.5l9 5"/>',
  edit:'<path d="m14 5 5 5M4 20l5-1L21 7a2 2 0 0 0-5-5L4 14ZM4 14l5 5"/>',
  send:'<path d="m3 3 18 8-8 3-3 8ZM3 3l10 11"/>',
  more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  wifi:'<path d="M3 8a15 15 0 0 1 18 0M6 12a10 10 0 0 1 12 0M9 16a5 5 0 0 1 6 0M12 20h.01"/>',
  signal:'<path d="M4 19v-3M9 19v-7M14 19V8M19 19V4"/>',
  battery:'<rect x="2" y="6" width="17" height="12" rx="3"/><path d="M22 10v4"/><path d="M5 9h10v6H5Z" fill="currentColor" stroke="none"/>',
  branch:'<circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><path d="M6 7v10M18 7v2a5 5 0 0 1-5 5H6"/>',
  shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z"/><path d="m8 12 3 3 5-6"/>'
};
const icon=(name,cls='')=>`<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]||ICONS.info}</svg>`;
const money=(n,d=0)=>new Intl.NumberFormat('sv-SE',{minimumFractionDigits:d,maximumFractionDigits:d}).format(n).replace(/\u00a0/g,' ');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

ICONS.settings = '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>';
ICONS.trash = '<path d="M4 7h16M10 11v6M14 11v6M5 7l1 13a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-13M9 7V4h6v3"/>';
ICONS.print = '<path d="M7 9V3h10v6M7 17H4v-7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v7h-3M7 14h10v7H7Z"/>';

/* ---------- Datum ---------- */
const pad = n => String(n).padStart(2, '0');
const isoOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => isoOf(new Date());
const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return isoOf(d); };
const MONTHS = ['jan', 'feb', 'mars', 'apr', 'maj', 'juni', 'juli', 'aug', 'sep', 'okt', 'nov', 'dec'];
const DAYS = ['Söndag', 'Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag'];
const fmtDate = iso => { if (!iso) return ''; const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]}${y !== new Date().getFullYear() ? ' ' + y : ''}`; };
const weekday = iso => DAYS[new Date(iso + 'T12:00:00').getDay()];
const hm = t => (t || '').replace(':', '.');
const mondayOf = iso => { const d = new Date(iso + 'T12:00:00'); return addDays(iso, -((d.getDay() + 6) % 7)); };
function isoWeek(iso) {
  const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7);
  const w1 = new Date(d.getFullYear(), 0, 4);
  return 1 + Math.round(((d - w1) / 864e5 - 3 + (w1.getDay() + 6) % 7) / 7);
}
const round2 = n => Math.round(n * 100) / 100;
const duration = h => { const m = Math.round(h * 60); return `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`; };
const initials = s => String(s || '?').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();

/* ---------- Lagring ---------- */
const KEY = 'kragsta-elektriska:v1';
let db = load();
function load() { try { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : null; } catch { return null; } }
function save() { localStorage.setItem(KEY, JSON.stringify(db)); }
const newId = () => (db.seq = (db.seq || 100) + 1);

function emptyData() {
  return {
    version: 1, seq: 100, nextJobNo: 1, timer: null,
    company: {name: 'Kragsta Elektriska', orgNr: '', vatNr: '', fTax: true, address: '', city: '', bankgiro: '', email: '', phone: '', nextInvoiceNo: 1, paymentDays: 30, interest: 'Dröjsmålsränta enligt räntelagen'},
    settings: {ownerName: '', hourRate: 750, travel: 350},
    ekp: {registered: false, compliancePerson: '', authorisation: '', workTypes: '', lastReview: ''},
    customers: [], jobs: [], invoices: []
  };
}
function newJob(fields) {
  return {id: newId(), no: db.nextJobNo++, status: 'planned', hourRate: db.settings.hourRate, travel: db.settings.travel,
    timeEntries: [], materials: [], ek: {answers: {}, signedBy: '', signedAt: null}, description: '', ...fields};
}
function exampleData() {
  const T = today();
  db = emptyData();
  Object.assign(db.company, {orgNr: '559000-0000', vatNr: 'SE559000000001', address: 'Exempelvägen 1', city: '431 30 Mölndal', bankgiro: '000-0000', email: 'info@example.com', phone: '070-000 00 00', nextInvoiceNo: 41});
  Object.assign(db.settings, {ownerName: 'Jimmy'});
  Object.assign(db.ekp, {registered: true, compliancePerson: 'Jimmy', authorisation: 'AB', workTypes: 'Elinstallationer i bostäder och lokaler', lastReview: addDays(T, -200)});
  const c = (o) => { const x = {id: newId(), reverseCharge: false, orgNr: '', vatNr: '', ...o}; db.customers.push(x); return x.id; };
  const anna = c({name: 'Anna Berg', type: 'private', email: 'anna@example.com', phone: '070-000 00 01', address: 'Björkvägen 12', city: '431 42 Mölndal'});
  const brf = c({name: 'BRF Eken', type: 'company', orgNr: '769600-0000', email: 'styrelsen@example.com', phone: '070-000 00 02', address: 'Ekvägen 8', city: '431 42 Mölndal'});
  const martin = c({name: 'Martin Lind', type: 'private', email: 'martin@example.com', phone: '070-000 00 03', address: 'Ängsgatan 4', city: '431 42 Mölndal'});
  const lindgren = c({name: 'Lindgrens Bygg AB', type: 'company', orgNr: '556600-0000', vatNr: 'SE556600000001', reverseCharge: true, email: 'kontor@example.com', phone: '070-000 00 04', address: 'Industrivägen 3', city: '431 42 Mölndal'});
  const allOk = () => ({answers: Object.fromEntries(EK_ITEMS.map(i => [i.id, {status: 'ok', value: '', note: ''}])), signedBy: 'Jimmy', signedAt: null});
  const add = j => { const x = newJob(j); db.jobs.push(x); return x; };
  const old1 = add({customerId: martin, title: 'Felsökning i garage', date: addDays(T, -45), time: '08:00', end: '12:00', status: 'done', description: 'Jordfelsbrytaren löser ut.',
    timeEntries: [{id: newId(), date: addDays(T, -45), hours: 4, description: 'Felsökning och byte av jordfelsbrytare'}],
    materials: [{id: newId(), name: 'Jordfelsbrytare 40 A', qty: 1, unit: 'st', price: 890}], ek: {...allOk(), signedAt: addDays(T, -45)}});
  const old2 = add({customerId: brf, title: 'Byte av elcentral', date: addDays(T, -30), time: '07:30', end: '16:00', status: 'done', description: 'Ny central i tvättstugan.',
    timeEntries: [{id: newId(), date: addDays(T, -30), hours: 7.5, description: 'Demontering och montering av central'}],
    materials: [{id: newId(), name: 'Elcentral 36 moduler', qty: 1, unit: 'st', price: 2450}, {id: newId(), name: 'Dvärgbrytare 10 A', qty: 8, unit: 'st', price: 95}], ek: {...allOk(), signedAt: addDays(T, -30)}});
  add({customerId: martin, title: 'Laddbox i carport', date: addDays(T, -3), time: '08:00', end: '14:00', status: 'done', description: 'Laddbox 11 kW med egen grupp.',
    timeEntries: [{id: newId(), date: addDays(T, -3), hours: 5, description: 'Kabeldragning och montering'}],
    materials: [{id: newId(), name: 'Laddbox 11 kW', qty: 1, unit: 'st', price: 9800}, {id: newId(), name: 'Kabel EKK 5G6', qty: 20, unit: 'm', price: 38}], ek: {...allOk(), signedAt: addDays(T, -3)}});
  const anna1 = add({customerId: anna, title: 'Nya uttag i kök', date: T, time: '09:00', end: '12:00', status: 'active', description: 'Sex jordade uttag och kompletterande kabeldragning.',
    timeEntries: [{id: newId(), date: addDays(T, -1), hours: 2.5, description: 'Kabeldragning'}],
    materials: [{id: newId(), name: 'Vägguttag, jordat', qty: 6, unit: 'st', price: 145}, {id: newId(), name: 'Installationskabel', qty: 15, unit: 'm', price: 24}]});
  ['kannedom', 'krav', 'bemanning', 'omfattning', 'sakerhet'].forEach(k => anna1.ek.answers[k] = {status: 'ok', value: '', note: ''});
  add({customerId: brf, title: 'Belysning i trapphus', date: T, time: '13:00', end: '15:00', description: 'Byte av armaturer i entré och trapphus.'});
  add({customerId: lindgren, title: 'El till tillbyggnad', date: addDays(T, 2), time: '08:00', end: '16:00', description: 'Rördragning och uttag enligt ritning.'});
  const i1 = {id: newId(), jobId: old1.id, customerId: martin, status: 'draft', rot: null};
  const i2 = {id: newId(), jobId: old2.id, customerId: brf, status: 'draft', rot: null};
  db.invoices.push(i1, i2);
  issue(i1, addDays(T, -44));
  issue(i2, addDays(T, -29));
  i2.status = 'paid'; i2.payment = {date: addDays(T, -10), method: 'bankgiro', electronic: true};
  save();
}

/* ---------- Uppslag och beräkningar ---------- */
const getCustomer = id => db.customers.find(c => c.id === Number(id));
const getJob = id => db.jobs.find(j => j.id === Number(id));
const getInvoice = id => db.invoices.find(i => i.id === Number(id));
const invoiceForJob = job => db.invoices.find(i => i.jobId === job.id);
const jobHours = job => job.timeEntries.reduce((a, t) => a + t.hours, 0);
const jobMaterials = job => job.materials.reduce((a, m) => a + m.qty * m.price, 0);
const isLocked = job => { const inv = invoiceForJob(job); return Boolean(inv && inv.status !== 'draft'); };
const isOverdue = inv => inv.status === 'sent' && inv.dueDate < today();
const JOB_STATUS = {planned: ['Planerat', 'planned'], active: ['Pågår', 'lemon'], done: ['Klart', 'draft'], invoiced: ['Fakturerat', 'planned']};
const jobStatus = job => { const s = JOB_STATUS[job.status] || JOB_STATUS.planned; return status(s[0], s[1]); };
function invoiceStatus(inv) {
  if (inv.status === 'draft') return status('Utkast', 'draft');
  if (inv.status === 'paid') return status('Betald', 'planned');
  return isOverdue(inv) ? status('Förfallen', 'warning') : status('Skickad', 'lemon');
}

// Fakturans innehåll. Utkast räknas från jobbet; utfärdade fakturor läses från sin låsta kopia.
function calc(inv) {
  if (inv.snapshot) return inv.snapshot;
  const job = getJob(inv.jobId), c = getCustomer(inv.customerId);
  const hours = jobHours(job), lines = [];
  if (hours) lines.push({text: 'Arbete', qty: round2(hours), unit: 'tim', price: job.hourRate, amount: round2(hours * job.hourRate)});
  job.materials.forEach(m => lines.push({text: m.name, qty: m.qty, unit: m.unit, price: m.price, amount: round2(m.qty * m.price)}));
  if (job.travel) lines.push({text: 'Resa och servicebil', qty: 1, unit: 'st', price: job.travel, amount: job.travel});
  const labor = round2(hours * job.hourRate), material = round2(jobMaterials(job));
  const net = round2(lines.reduce((a, l) => a + l.amount, 0));
  const reverse = c.type === 'company' && Boolean(c.reverseCharge);
  const vat = reverse ? 0 : round2(net * VAT_RATE);
  const rot = !reverse && c.type === 'private' && inv.rot ? rotBreakdown(labor, inv.rot) : {total: 0, buyers: []};
  return {customer: {...c}, job: {no: job.no, title: job.title, date: job.date, firstDate: job.timeEntries.map(t => t.date).sort()[0] || job.date},
    company: {...db.company}, hours, labor, material, travel: job.travel || 0, lines, net, vat, reverse, rot, total: round2(net + vat - rot.total)};
}
function issue(inv, date = today()) {
  const year = date.slice(0, 4);
  inv.number = `${year}-${String(db.company.nextInvoiceNo).padStart(3, '0')}`;
  db.company.nextInvoiceNo++;
  inv.issuedDate = date;
  inv.dueDate = addDays(date, db.company.paymentDays);
  inv.snapshot = calc(inv);
  inv.snapshot.company = {...db.company, nextInvoiceNo: undefined};
  inv.status = 'sent';
  const job = getJob(inv.jobId); if (job) job.status = 'invoiced';
}

/* ---------- Gemensamma byggstenar ---------- */
const status = (label, cls = 'planned') => `<span class="status ${cls}">${label}</span>`;
const heading = (title, sub = '', extra = '') => `<div class="page-heading"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${extra}</div>`;
const backbar = (to, label = '') => `<div class="topbar no-print"><button class="icon-button" data-go="${to}" aria-label="Tillbaka">${icon('back')}</button><span>${label}</span><span style="width:40px"></span></div>`;
const row = ({go, action, id, sym = 'jobs', late = false, title, sub = '', end = icon('chevron', 'chevron')}) =>
  `<button class="attention-row" ${go ? `data-go="${go}"` : ''} ${action ? `data-action="${action}"` : ''} ${id ? `data-id="${id}"` : ''}><span class="attention-symbol${late ? ' late' : ''}">${icon(sym)}</span><span class="row-copy"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${end}</button>`;
const empty = (ic, text) => `<div class="empty-state">${icon(ic)}${text}</div>`;
const cityName = c => (c.city || '').replace(/^\d{3}\s?\d{2}\s*/, '');

/* ---------- Skärmar ---------- */
function welcome() {
  return `<div class="welcome"><img src="assets/kragsta-elektriska.svg" width="220" height="108" alt="Kragsta Elektriska"><h1>Kunder, jobb och fakturor</h1><p>Prototyp. All data sparas i den här webbläsaren och skickas ingenstans.</p><button class="btn btn-primary block" data-action="start-example">Starta med exempeldata ${icon('arrow')}</button><button class="btn btn-secondary block" data-action="start-empty">Starta tomt</button><a class="text-button" href="demo.html">Om prototypen</a></div>`;
}

function home() {
  const T = today();
  const upcoming = db.jobs.filter(j => ['planned', 'active'].includes(j.status) && j.date >= T).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const next = upcoming[0];
  const todayCount = db.jobs.filter(j => j.date === T).length;
  const toInvoice = db.jobs.filter(j => j.status === 'done' && !invoiceForJob(j)).length + db.invoices.filter(i => i.status === 'draft').length;
  const tasks = attention();
  const c = next && getCustomer(next.customerId);
  const owner = `<button class="avatar owner" data-go="installningar" aria-label="Inställningar">${db.settings.ownerName ? esc(initials(db.settings.ownerName)) : icon('settings')}</button>`;
  return `${db.timer ? '' : `<div class="app-header"><img class="app-wordmark" src="assets/kragsta-icon.svg" width="36" height="36" alt="Kragsta Elektriska">${owner}</div>`}
  ${heading('Idag', `${weekday(T)} ${fmtDate(T)}`, db.timer ? owner : '')}
  <div class="stats"><button class="stat" data-go="planering"><div class="stat-value">${todayCount}</div><span class="stat-label">Jobb idag ${icon('upRight')}</span></button><button class="stat lemon" data-go="jobb?filter=done"><div class="stat-value">${toInvoice}</div><span class="stat-label">Att fakturera ${icon('upRight')}</span></button></div>
  <div class="section-heading"><h3>Nästa besök</h3><button class="text-button" data-go="planering">Planering ${icon('arrow')}</button></div>
  ${next ? `<article class="next-job"><div class="job-topline"><span class="job-time">${icon('clock')}${next.date === T ? '' : esc(fmtDate(next.date)) + ', '}${hm(next.time)}–${hm(next.end)}</span>${jobStatus(next)}</div><h3>${esc(next.title)}</h3><p>${esc(c?.name)}<br>${icon('pin')}${esc(c?.address)}, ${esc(cityName(c || {}))}</p><button class="btn btn-primary block" data-go="jobb/${next.id}">Öppna jobbet ${icon('arrow')}</button></article>`
    : `${empty('calendar', 'Inga inbokade besök.')}<button class="btn btn-outline block" data-go="jobb/ny">${icon('plus')}Boka jobb</button>`}
  <div class="section-heading"><h3>Att göra</h3><span class="customer-count">${tasks.length}</span></div>
  ${tasks.length ? tasks.join('') : '<p class="tiny-note">Inget att åtgärda.</p>'}`;
}

function attention() {
  const out = [], T = today();
  const missing = companyMissing(db.company);
  if (missing.length) out.push(row({go: 'foretag', sym: 'warning', late: true, title: 'Företagsuppgifter saknas', sub: missing.join(', ')}));
  db.invoices.filter(isOverdue).forEach(i => out.push(row({go: `fakturor/${i.id}`, sym: 'warning', late: true, title: `Förfallen faktura ${esc(i.number)}`, sub: `${esc(i.snapshot.customer.name)} · ${money(i.snapshot.total)} kr · förföll ${fmtDate(i.dueDate)}`})));
  db.jobs.filter(j => j.status === 'done' && !invoiceForJob(j)).forEach(j => out.push(row({go: `jobb/${j.id}`, sym: 'invoice', title: 'Klart att fakturera', sub: `${esc(j.title)} · ${esc(getCustomer(j.customerId)?.name)}`})));
  db.invoices.filter(i => i.status === 'draft').forEach(i => out.push(row({go: `fakturor/${i.id}`, sym: 'invoice', title: 'Fakturautkast', sub: `${esc(getJob(i.jobId)?.title)} · ${esc(getCustomer(i.customerId)?.name)}`})));
  db.jobs.filter(j => ['done', 'invoiced'].includes(j.status) && !ekProgress(j.ek).complete).forEach(j => out.push(row({go: `jobb/${j.id}/egenkontroll`, sym: 'shield', title: 'Egenkontroll ej signerad', sub: `${esc(j.title)} · ${ekProgress(j.ek).answered} av ${EK_ITEMS.length}`})));
  db.invoices.filter(i => i.status === 'paid' && i.rot && i.payment?.electronic && !i.rotCase?.requested).forEach(i => out.push(row({go: `fakturor/${i.id}/rot`, sym: 'branch', title: 'Begär ROT-utbetalning', sub: `Faktura ${esc(i.number)} · senast ${rotDeadline(i.payment.date)}`})));
  const due = db.ekp.lastReview ? addDays(db.ekp.lastReview, 365) : null;
  if (!due || due < T) out.push(row({go: 'egenkontrollprogram', sym: 'shield', late: Boolean(due), title: 'Översyn av egenkontrollprogrammet', sub: due ? `Skulle ha gjorts senast ${fmtDate(due)}` : 'Ingen översyn registrerad'}));
  return out;
}

const ui = {search: '', customerFilter: 'all', jobFilter: 'current', invoiceFilter: 'all', weekStart: null, day: null};

function customers() {
  const q = ui.search.toLowerCase();
  const list = db.customers.filter(c => (ui.customerFilter === 'all' || c.type === ui.customerFilter) && `${c.name} ${c.address} ${c.city}`.toLowerCase().includes(q)).sort((a, b) => a.name.localeCompare(b.name, 'sv'));
  return `${heading('Kunder', '', `<button class="icon-button outlined" data-go="kunder/ny" aria-label="Ny kund">${icon('plus')}</button>`)}
  <label class="search-box">${icon('search')}<input aria-label="Sök kund eller adress" data-search placeholder="Sök kund eller adress" value="${esc(ui.search)}"></label>
  <div class="filters">${[['all', 'Alla'], ['private', 'Privat'], ['company', 'Företag']].map(([v, l]) => `<button class="chip ${ui.customerFilter === v ? 'selected' : ''}" data-ui="customerFilter" data-value="${v}" aria-pressed="${ui.customerFilter === v}">${l}</button>`).join('')}</div>
  <div class="customer-list">${list.length ? list.map(c => `<button class="customer-row" data-go="kunder/${c.id}"><span class="avatar">${esc(initials(c.name))}</span><span class="row-copy"><b>${esc(c.name)}</b><small>${esc(c.address)} · ${c.type === 'company' ? 'Företag' : 'Privatperson'}</small></span>${icon('chevron', 'chevron')}</button>`).join('')
    : empty('search', db.customers.length ? 'Ingen kund matchar sökningen.' : 'Inga kunder ännu.')}</div>
  <button class="btn btn-primary block" data-go="kunder/ny">${icon('plus')}Ny kund</button>`;
}

function customerDetail(id) {
  const c = getCustomer(id); if (!c) return notFound();
  const jobs = db.jobs.filter(j => j.customerId === c.id).sort((a, b) => b.date.localeCompare(a.date));
  const invs = db.invoices.filter(i => i.customerId === c.id && i.status !== 'draft');
  return `${backbar('kunder', 'Kund')}${heading(esc(c.name), c.type === 'company' ? 'Företag' : 'Privatperson', `<button class="icon-button outlined" data-go="kunder/${c.id}/andra" aria-label="Ändra kund">${icon('edit')}</button>`)}
  <div class="customer-detail-address">
    ${c.type === 'company' ? `<div class="detail-line">${icon('invoice')}<span>Org.nr ${esc(c.orgNr || 'saknas')}${c.vatNr ? ` · ${esc(c.vatNr)}` : ''}${c.reverseCharge ? '<br>Omvänd byggmoms' : ''}</span></div>` : ''}
    <div class="detail-line">${icon('pin')}<span>${esc(c.address)}<br>${esc(c.city)}</span></div>
    ${c.phone ? `<a class="detail-line" href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${icon('phone')}${esc(c.phone)}</a>` : ''}
    ${c.email ? `<a class="detail-line" href="mailto:${esc(c.email)}">${icon('mail')}${esc(c.email)}</a>` : ''}
  </div>
  <button class="btn btn-primary block" data-go="jobb/ny?kund=${c.id}">${icon('plus')}Nytt jobb</button>
  <div class="section-heading"><h3>Jobb</h3><span class="customer-count">${jobs.length}</span></div>
  ${jobs.length ? jobs.map(j => row({go: `jobb/${j.id}`, title: esc(j.title), sub: `${fmtDate(j.date)} · #${j.no}`, end: jobStatus(j)})).join('') : '<p class="tiny-note">Inga jobb.</p>'}
  ${invs.length ? `<div class="section-heading"><h3>Fakturor</h3></div>${invs.map(i => row({go: `fakturor/${i.id}`, sym: 'invoice', title: `${esc(i.number)} · ${money(i.snapshot.total, 2)} kr`, sub: `Förfaller ${fmtDate(i.dueDate)}`, end: invoiceStatus(i)})).join('')}` : ''}`;
}

function customerForm(id, query) {
  const c = id ? getCustomer(id) : {type: 'private'};
  if (!c) return notFound();
  const back = id ? `kunder/${id}` : query.retur === 'jobb' ? 'jobb/ny' : 'kunder';
  return `${backbar(back)}${heading(id ? 'Ändra kund' : 'Ny kund')}
  <form class="form" data-form="customer" data-id="${id || ''}" data-return="${esc(query.retur || '')}">
    <label>Kundtyp<select name="type"><option value="private" ${c.type === 'private' ? 'selected' : ''}>Privatperson</option><option value="company" ${c.type === 'company' ? 'selected' : ''}>Företag</option></select></label>
    <label>Namn<input name="name" required maxlength="80" value="${esc(c.name)}"></label>
    <div class="company-fields">
      <label>Organisationsnummer<input name="orgNr" maxlength="11" placeholder="556677-8899" value="${esc(c.orgNr)}"></label>
      <label class="check-label"><input type="checkbox" name="reverseCharge" ${c.reverseCharge ? 'checked' : ''}><span>Byggföretag som själv säljer byggtjänster (omvänd byggmoms)</span></label>
      <label>Momsregistreringsnummer<input name="vatNr" maxlength="14" placeholder="SE556677889901" value="${esc(c.vatNr)}"></label>
    </div>
    <label>E-post<input name="email" type="email" maxlength="120" value="${esc(c.email)}"></label>
    <label>Telefon<input name="phone" type="tel" maxlength="30" value="${esc(c.phone)}"></label>
    <label>Adress<input name="address" required maxlength="100" value="${esc(c.address)}"></label>
    <label>Postnummer och ort<input name="city" required maxlength="60" placeholder="431 42 Mölndal" value="${esc(c.city)}"></label>
    <p class="validation" role="alert" hidden></p>
    <button class="btn btn-primary block" type="submit">Spara ${icon('check')}</button>
    ${id ? `<button type="button" class="text-button" data-action="delete-customer" data-id="${id}">${icon('trash')}Ta bort kund</button>` : ''}
  </form>`;
}

function jobList(query) {
  if (query.filter) ui.jobFilter = query.filter;
  const f = ui.jobFilter;
  const match = j => f === 'all' || (f === 'current' ? ['planned', 'active'].includes(j.status) : j.status === f);
  const list = db.jobs.filter(match).sort((a, b) => f === 'current' ? (a.date + a.time).localeCompare(b.date + b.time) : b.date.localeCompare(a.date));
  return `${heading('Jobb', '', `<button class="icon-button outlined" data-go="jobb/ny" aria-label="Nytt jobb">${icon('plus')}</button>`)}
  <div class="filters">${[['current', 'Aktuella'], ['done', 'Att fakturera'], ['invoiced', 'Fakturerade'], ['all', 'Alla']].map(([v, l]) => `<button class="chip ${f === v ? 'selected' : ''}" data-ui="jobFilter" data-value="${v}" aria-pressed="${f === v}">${l}</button>`).join('')}<button class="chip" data-go="planering">${icon('calendar')}Planering</button></div>
  ${list.length ? list.map(j => row({go: `jobb/${j.id}`, title: esc(j.title), sub: `${esc(getCustomer(j.customerId)?.name)} · ${fmtDate(j.date)} ${hm(j.time)}`, end: jobStatus(j)})).join('') : empty('jobs', 'Inga jobb i den här listan.')}`;
}

function planning() {
  const T = today();
  ui.weekStart = ui.weekStart || mondayOf(T);
  ui.day = ui.day || T;
  const days = [...Array(7)].map((_, i) => addDays(ui.weekStart, i));
  const jobsOn = d => db.jobs.filter(j => j.date === d).sort((a, b) => a.time.localeCompare(b.time));
  const list = jobsOn(ui.day);
  const last = days[6];
  const range = `${Number(days[0].slice(8))}${days[0].slice(5, 7) !== last.slice(5, 7) ? ' ' + MONTHS[Number(days[0].slice(5, 7)) - 1] : ''}–${Number(last.slice(8))} ${MONTHS[Number(last.slice(5, 7)) - 1]}`;
  return `${heading('Planering', '', `<button class="icon-button outlined" data-go="jobb/ny?datum=${ui.day}" aria-label="Boka jobb">${icon('plus')}</button>`)}
  <div class="month-nav"><button class="icon-button" data-action="week" data-step="-7" aria-label="Föregående vecka">${icon('back')}</button><h3>v. ${isoWeek(ui.weekStart)} · ${range}</h3><button class="icon-button" data-action="week" data-step="7" aria-label="Nästa vecka">${icon('arrow')}</button></div>
  <div class="week-strip">${days.map(d => `<button class="day ${d === ui.day ? 'selected' : ''}" data-action="day" data-day="${d}" aria-label="${weekday(d)} ${fmtDate(d)}" aria-pressed="${d === ui.day}"><small>${weekday(d)[0]}</small><b>${Number(d.slice(8))}</b><span class="day-dot" style="${jobsOn(d).length ? '' : 'visibility:hidden'}"></span></button>`).join('')}</div>
  <div class="schedule-header"><span>${weekday(ui.day)} ${fmtDate(ui.day)}${ui.day === T ? ' · idag' : ''}</span><small>${list.length} besök</small></div>
  ${list.length ? list.map(j => { const c = getCustomer(j.customerId); return `<div class="schedule-job"><div class="timeline">${hm(j.time)}</div><button class="schedule-detail featured" data-go="jobb/${j.id}"><span>${hm(j.time)}–${hm(j.end)} · ${JOB_STATUS[j.status][0]}</span><h3>${esc(j.title)}</h3><p>${esc(c?.name)}<br>${esc(c?.address)}</p></button></div>`; }).join('') : empty('calendar', 'Inga besök.')}
  <div style="margin-top:23px"><button class="btn btn-outline block" data-go="jobb/ny?datum=${ui.day}">${icon('plus')}Boka jobb ${fmtDate(ui.day)}</button></div>`;
}

function jobForm(id, query) {
  const j = id ? getJob(id) : {customerId: Number(query.kund) || db.customers[0]?.id, date: query.datum || today(), time: '08:00', end: '12:00', description: ''};
  if (!j) return notFound();
  if (!db.customers.length) return `${backbar('jobb')}${heading('Nytt jobb')}${empty('users', 'Lägg till en kund först.')}<button class="btn btn-primary block" data-go="kunder/ny?retur=jobb">${icon('plus')}Ny kund</button>`;
  return `${backbar(id ? `jobb/${id}` : 'jobb')}${heading(id ? 'Ändra jobb' : 'Nytt jobb')}
  <form class="form" data-form="job" data-id="${id || ''}">
    <label>Kund<select name="customerId">${db.customers.map(c => `<option value="${c.id}" ${c.id === j.customerId ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
    ${id ? '' : `<button type="button" class="text-button" data-go="kunder/ny?retur=jobb">${icon('plus')}Ny kund</button>`}
    <label>Arbete<input name="title" required maxlength="70" placeholder="Byte av uttag i kök" value="${esc(j.title)}"></label>
    <label>Datum<input type="date" name="date" required value="${esc(j.date)}"></label>
    <div class="form-split"><label>Från<input type="time" name="time" required value="${esc(j.time)}"></label><label>Till<input type="time" name="end" required value="${esc(j.end)}"></label></div>
    <label>Beskrivning<textarea name="description" maxlength="500">${esc(j.description)}</textarea></label>
    <p class="validation" role="alert" hidden></p>
    <button class="btn btn-primary block" type="submit">${id ? 'Spara' : 'Boka jobbet'} ${icon('check')}</button>
    ${id && !invoiceForJob(j) ? `<button type="button" class="text-button" data-action="delete-job" data-id="${id}">${icon('trash')}Ta bort jobb</button>` : ''}
  </form>`;
}

function timerText() { const s = Math.max(0, Math.floor((Date.now() - db.timer.start) / 1000)); return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`; }
function timerHeader() {
  const j = getJob(db.timer.jobId);
  return `<header class="app-header timer-app-header"><img class="app-wordmark" src="assets/kragsta-icon.svg" width="36" height="36" alt="Kragsta Elektriska"><section class="running-job timer-statusbar" aria-label="Pågående jobb"><button class="running-job-main" data-go="jobb/${j.id}" aria-label="Öppna pågående jobb: ${esc(j.title)}"><span class="running-job-copy"><small class="running-job-label"><span class="running-dot" aria-hidden="true"></span>Pågår</small><b class="running-job-title">${esc(j.title)}</b></span><span class="timer-readout" data-timer>${timerText()}</span></button><button class="running-job-stop" data-action="timer" data-id="${j.id}" aria-label="Stoppa och spara tid">${icon('pause')}</button></section></header>`;
}

function jobDetail(id) {
  const j = getJob(id); if (!j) return notFound();
  const c = getCustomer(j.customerId), inv = invoiceForJob(j), locked = isLocked(j), running = db.timer?.jobId === j.id;
  const p = ekProgress(j.ek);
  return `${backbar('jobb', `Jobb #${j.no}`)}
  <div class="job-heading">${jobStatus(j)}<h2>${esc(j.title)}</h2><p>${weekday(j.date)} ${fmtDate(j.date)} · ${hm(j.time)}–${hm(j.end)}</p></div>
  <button class="contact-panel" data-go="kunder/${c.id}"><span class="avatar">${esc(initials(c.name))}</span><span class="row-copy"><b>${esc(c.name)}</b><small>${esc(c.address)}, ${esc(cityName(c))}</small></span>${icon('chevron', 'chevron')}</button>
  ${c.phone ? `<a class="detail-line" href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${icon('phone')}<span>${esc(c.phone)}</span></a>` : ''}
  <a class="detail-line" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.address}, ${c.city}`)}" target="_blank" rel="noopener">${icon('pin')}<span>Vägbeskrivning</span></a>
  ${j.description ? `<p class="job-description">${esc(j.description)}</p>` : ''}
  ${running ? `<section class="timer-bar" aria-label="Pågående tidsregistrering"><span class="inline-timer-copy"><small>Timer</small><b class="timer-readout" data-timer>${timerText()}</b></span><button class="btn btn-primary" data-action="timer" data-id="${j.id}">${icon('pause')}Stoppa</button></section>` : ''}
  <div class="job-summary"><div><small>${icon('clock')}Tid</small><b>${duration(jobHours(j))}</b></div><div><small>${icon('box')}Material exkl. moms</small><b>${money(jobMaterials(j))} kr</b></div></div>
  ${locked ? '<p class="tiny-note">Fakturerat. Underlaget är låst.</p>' : `<div class="action-pair">${running ? '' : `<button class="btn btn-primary" data-action="timer" data-id="${j.id}">${icon('play')}Starta timer</button>`}<button class="btn btn-secondary" data-go="jobb/${j.id}/underlag">${icon('plus')}Tid & material</button></div>`}
  <div class="section-heading"><h3>Egenkontroll</h3><span class="customer-count">${p.answered} av ${p.total}</span></div>
  ${row({go: `jobb/${j.id}/egenkontroll`, sym: p.complete ? 'check' : 'shield', late: p.deviations.length > 0, title: p.complete ? 'Signerad' : p.answered ? 'Påbörjad' : 'Ej påbörjad', sub: p.deviations.length ? `${p.deviations.length} avvikelse${p.deviations.length > 1 ? 'r' : ''}` : ''})}
  <div class="ek-progress" role="progressbar" aria-label="Egenkontroll" aria-valuemin="0" aria-valuemax="${p.total}" aria-valuenow="${p.answered}"><span style="width:${Math.round(p.answered / p.total * 100)}%"></span></div>
  <div class="section-heading"><h3>Faktura</h3></div>
  ${inv ? row({go: `fakturor/${inv.id}`, sym: 'invoice', title: inv.number ? `Faktura ${esc(inv.number)}` : 'Fakturautkast', sub: `${money(calc(inv).total, 2)} kr`, end: invoiceStatus(inv)})
    : `<div class="invoice-cta"><button class="btn btn-primary block" data-action="create-invoice" data-id="${j.id}">${icon('invoice')}Skapa fakturautkast</button>${j.status !== 'done' ? `<button class="btn btn-secondary block" data-action="job-done" data-id="${j.id}" style="margin-top:8px">${icon('check')}Markera som klart</button>` : ''}</div>`}
  <button class="text-button" data-go="jobb/${j.id}/andra">${icon('edit')}Ändra jobb</button>`;
}

function tracking(id) {
  const j = getJob(id); if (!j) return notFound();
  const locked = isLocked(j);
  const entries = [...j.timeEntries].sort((a, b) => a.date.localeCompare(b.date));
  return `${backbar(`jobb/${j.id}`, 'Tid & material')}${heading('Tid & material')}<p class="tracking-context">${esc(j.title)} · ${esc(getCustomer(j.customerId)?.name)}</p>
  ${locked ? '<p class="tiny-note">Fakturerat. Underlaget är låst.</p>' : ''}
  <section class="track-section"><header><h3>${icon('clock')}Arbetstid</h3><strong>${duration(jobHours(j))}</strong></header>
    ${entries.map(t => `<div class="track-row"><div><b>${esc(t.description)}</b><small>${fmtDate(t.date)}</small></div><span>${duration(t.hours)}${locked ? '' : `<button class="icon-button" data-action="remove-time" data-job="${j.id}" data-id="${t.id}" aria-label="Ta bort ${esc(t.description)}">${icon('trash')}</button>`}</span></div>`).join('') || '<p class="tiny-note">Ingen tid registrerad.</p>'}
    ${locked ? '' : `<div class="track-buttons"><button class="btn btn-secondary" data-action="add-time" data-id="${j.id}">${icon('plus')}Lägg till tid</button><button class="btn btn-secondary" data-action="timer" data-id="${j.id}">${icon(db.timer?.jobId === j.id ? 'pause' : 'play')}${db.timer?.jobId === j.id ? 'Stoppa timer' : 'Starta timer'}</button></div>`}
  </section>
  <section class="track-section"><header><h3>${icon('box')}Material</h3><strong>${money(jobMaterials(j))} kr</strong></header>
    ${j.materials.map(m => `<div class="track-row"><div><b>${esc(m.name)}</b><small>${money(m.qty, Number.isInteger(m.qty) ? 0 : 2)} ${esc(m.unit)} × ${money(m.price, 2)} kr</small></div><span>${money(m.qty * m.price)} kr${locked ? '' : `<button class="icon-button" data-action="edit-material" data-job="${j.id}" data-id="${m.id}" aria-label="Ändra ${esc(m.name)}">${icon('edit')}</button>`}</span></div>`).join('') || '<p class="tiny-note">Inget material registrerat.</p>'}
    ${locked ? '' : `<button class="btn btn-secondary block" style="margin-top:10px" data-action="edit-material" data-job="${j.id}">${icon('plus')}Lägg till material</button>`}
    <p class="material-note">Försäljningspriser exkl. moms</p>
  </section>
  <section class="track-section"><header><h3>${icon('invoice')}Pris</h3>${locked ? '' : `<button class="icon-button" data-action="edit-prices" data-id="${j.id}" aria-label="Ändra timpris och resa">${icon('edit')}</button>`}</header>
    <div class="track-row"><div><b>Timpris</b></div><span>${money(j.hourRate)} kr/tim</span></div>
    <div class="track-row"><div><b>Resa och servicebil</b></div><span>${money(j.travel || 0)} kr</span></div>
  </section>
  <div class="track-total"><span>Summa exkl. moms</span><b>${money(jobHours(j) * j.hourRate + jobMaterials(j) + (j.travel || 0))} kr</b></div>
  <button class="btn btn-primary block" data-go="jobb/${j.id}">Klart ${icon('check')}</button>`;
}

function egenkontroll(id) {
  const j = getJob(id); if (!j) return notFound();
  const p = ekProgress(j.ek), a = j.ek.answers;
  return `${backbar(`jobb/${j.id}`, 'Egenkontroll')}${heading('Egenkontroll', `${esc(j.title)} · ${esc(getCustomer(j.customerId)?.name)}`)}
  <div class="ek-summary"><div><small>Avklarat</small><b>${p.answered} av ${p.total}</b></div><div><small>Avvikelser</small><b>${p.deviations.length}</b></div><div><small>Signerad</small><b>${j.ek.signedAt ? 'Ja' : 'Nej'}</b></div></div>
  ${EK_SECTIONS.map(s => `<section class="track-section ek-section"><header><h3>${esc(s.title)}</h3></header><p class="ek-ref">${esc(s.ref)}</p>${s.items.map(i => { const r = a[i.id] || {}; return `<button class="ek-row" data-action="ek-item" data-job="${j.id}" data-id="${i.id}"><span class="ek-check ${r.status || ''}" aria-hidden="true">${r.status === 'ok' ? icon('check') : r.status === 'avvikelse' ? icon('warning') : r.status === 'na' ? '–' : ''}</span><span class="row-copy"><b>${esc(i.label)}</b><small>${r.value ? `${esc(r.value)} ${esc(i.unit || '')} · ` : ''}${r.note ? esc(r.note) : esc(i.help)}</small></span>${status(ekStatusLabel(r.status), r.status === 'avvikelse' ? 'warning' : r.status ? 'planned' : 'draft')}</button>`; }).join('')}</section>`).join('')}
  <section class="track-section"><header><h3>Signering</h3></header>
    ${j.ek.signedAt ? `<p class="tiny-note">Signerad av ${esc(j.ek.signedBy)} ${fmtDate(j.ek.signedAt)}. Ändras en punkt tas signaturen bort.</p>` : ''}
    <button class="btn ${p.answered === p.total && !j.ek.signedAt ? 'btn-primary' : 'btn-secondary'} block" data-action="ek-sign" data-id="${j.id}" ${p.answered < p.total || j.ek.signedAt ? 'disabled' : ''}>${icon('edit')}${j.ek.signedAt ? 'Signerad' : 'Signera'}</button>
  </section>
  <button class="text-button" data-go="egenkontrollprogram">${icon('shield')}Egenkontrollprogram</button>`;
}

function invoices() {
  const f = ui.invoiceFilter;
  const match = i => f === 'all' || (f === 'overdue' ? isOverdue(i) : f === 'sent' ? i.status === 'sent' && !isOverdue(i) : i.status === f);
  const list = db.invoices.filter(match).sort((a, b) => (b.issuedDate || '9999').localeCompare(a.issuedDate || '9999'));
  return `${heading('Fakturor')}
  <div class="filters">${[['all', 'Alla'], ['draft', 'Utkast'], ['sent', 'Skickade'], ['overdue', 'Förfallna'], ['paid', 'Betalda']].map(([v, l]) => `<button class="chip ${f === v ? 'selected' : ''}" data-ui="invoiceFilter" data-value="${v}" aria-pressed="${f === v}">${l}</button>`).join('')}</div>
  ${list.length ? list.map(i => { const s = calc(i); return `<button class="invoice-list-row" data-go="fakturor/${i.id}"><div><b>${esc(s.customer.name)}</b><strong>${money(s.total, 2)} kr</strong></div><p>${i.number ? esc(i.number) : 'Utkast'} · ${esc(s.job.title)}${i.rot ? ' · ROT' : ''}${s.reverse ? ' · Omvänd moms' : ''}${i.status === 'sent' ? ` · förfaller ${fmtDate(i.dueDate)}` : ''}</p>${invoiceStatus(i)}</button>`; }).join('') : empty('invoice', 'Inga fakturor här.')}
  <p class="tiny-note">Fakturor skapas från ett jobb.</p>`;
}

function invoiceDetail(id) {
  const inv = getInvoice(id); if (!inv) return notFound();
  const s = calc(inv), draft = inv.status === 'draft', c = s.customer;
  const p = ekProgress(getJob(inv.jobId)?.ek), missing = companyMissing(db.company);
  const warnings = draft ? [
    !p.complete ? `<button class="text-button" data-go="jobb/${inv.jobId}/egenkontroll">${icon('shield')}Egenkontroll ej signerad (${p.answered} av ${p.total})</button>` : '',
    missing.length ? `<button class="text-button" data-go="foretag">${icon('warning')}Företagsuppgifter saknas: ${missing.join(', ')}</button>` : '',
    s.reverse && !validVatNr(c.vatNr) ? `<button class="text-button" data-go="kunder/${c.id}/andra">${icon('warning')}Kundens momsregistreringsnummer saknas</button>` : '',
    !s.lines.length ? '<p class="validation">Fakturan har inga rader.</p>' : ''
  ].filter(Boolean) : [];
  const rotLabel = inv.rot ? `${inv.rot.buyers.length} köpare · 30 %` : c.type === 'private' ? 'Ej valt' : 'Endast privatpersoner';
  return `${backbar('fakturor', draft ? 'Utkast' : `Faktura ${esc(inv.number)}`)}${heading(draft ? 'Fakturautkast' : `Faktura ${esc(inv.number)}`, '', invoiceStatus(inv))}
  <button class="invoice-customer" data-go="kunder/${c.id}"><span class="avatar">${esc(initials(c.name))}</span><span class="row-copy"><b>${esc(c.name)}</b><small>${esc(c.email || c.address)}</small></span>${icon('chevron', 'chevron')}</button>
  <div class="invoice-meta"><div><small>Fakturadatum</small><b>${draft ? 'Vid utfärdande' : fmtDate(inv.issuedDate)}</b></div><div><small>${draft ? 'Betalningsvillkor' : 'Förfallodatum'}</small><b>${draft ? `${db.company.paymentDays} dagar` : fmtDate(inv.dueDate)}</b></div></div>
  <div class="invoice-table">
    <div class="track-row"><div><b>Arbete</b><small>${duration(s.hours)} × ${money(s.lines[0]?.price || 0)} kr/tim</small></div><span>${money(s.labor, 2)} kr</span></div>
    <div class="track-row"><div><b>Material</b><small>${s.lines.filter(l => l.text !== 'Arbete' && l.text !== 'Resa och servicebil').length} rader</small></div><span>${money(s.material, 2)} kr</span></div>
    ${s.travel ? `<div class="track-row"><div><b>Resa och servicebil</b></div><span>${money(s.travel, 2)} kr</span></div>` : ''}
  </div>
  <div class="totals-row"><span class="muted">Summa exkl. moms</span><span>${money(s.net, 2)} kr</span></div>
  <div class="totals-row"><span class="muted">${s.reverse ? 'Moms · omvänd betalningsskyldighet' : 'Moms 25 %'}</span><span>${money(s.vat, 2)} kr</span></div>
  ${draft && !s.reverse ? `<button class="rot-button" data-action="rot" data-id="${inv.id}"><span>${icon('plus')}ROT-avdrag</span><small>${rotLabel} ${icon('chevron')}</small></button>` : ''}
  ${s.rot.total ? `<div class="totals-row"><span>ROT-avdrag</span><span>−${money(s.rot.total, 2)} kr</span></div>` : ''}
  ${warnings.length ? `<div class="invoice-warnings">${warnings.join('')}</div>` : ''}
  <div class="invoice-total"><small>Att betala${s.rot.total ? ' efter ROT' : ''}</small><b>${money(s.total, 2)} <em>kr</em></b></div>
  <div class="invoice-actions">
    ${draft ? `<button class="btn btn-primary block" data-action="review" data-id="${inv.id}" ${s.lines.length ? '' : 'disabled'}>Utfärda faktura ${icon('arrow')}</button>` : ''}
    ${inv.status === 'sent' ? `<button class="btn btn-primary block" data-action="payment" data-id="${inv.id}">${icon('check')}Registrera betalning</button><a class="btn btn-secondary block" href="${mailto(inv)}">${icon('mail')}Mejla fakturan</a>` : ''}
    ${isOverdue(inv) ? `<a class="btn btn-secondary block" href="${mailto(inv, true)}" data-action="reminded" data-id="${inv.id}">${icon('mail')}Skicka påminnelse</a>${inv.remindedAt ? `<p class="tiny-note">Påminnelse skickad ${fmtDate(inv.remindedAt)}.</p>` : ''}` : ''}
    ${inv.status === 'paid' ? `<p class="tiny-note">Betald ${fmtDate(inv.payment.date)} · ${esc(PAYMENT_METHODS.find(m => m[0] === inv.payment.method)?.[1])}</p>` : ''}
    ${inv.rot && !draft ? `<button class="btn btn-secondary block" data-go="fakturor/${inv.id}/rot">${icon('branch')}ROT-ärende</button>` : ''}
    <button class="text-button" data-go="fakturor/${inv.id}/dokument">${icon('invoice')}${draft ? 'Förhandsgranska' : 'Visa faktura'}</button>
    <button class="text-button" data-go="jobb/${inv.jobId}">${icon('jobs')}Till jobbet</button>
    ${draft ? `<button class="text-button" data-action="delete-invoice" data-id="${inv.id}">${icon('trash')}Ta bort utkast</button>` : ''}
  </div>`;
}

function mailto(inv, reminder = false) {
  const s = inv.snapshot, co = s.company;
  const subject = reminder ? `Påminnelse: faktura ${inv.number}` : `Faktura ${inv.number} från ${co.name}`;
  const body = `Hej ${s.customer.name},\n\n${reminder ? `Vi har inte fått betalt för faktura ${inv.number}, som förföll ${inv.dueDate}.` : `Här kommer faktura ${inv.number} för ${s.job.title}.`}\n\nAtt betala: ${money(s.total, 2)} kr\nFörfallodatum: ${inv.dueDate}\nBankgiro: ${co.bankgiro}\nReferens: ${inv.number}\n\nMed vänlig hälsning\n${db.settings.ownerName ? db.settings.ownerName + '\n' : ''}${co.name}${co.phone ? '\n' + co.phone : ''}`;
  return `mailto:${encodeURIComponent(s.customer.email || '')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function invoiceDocument(id) {
  const inv = getInvoice(id); if (!inv) return notFound();
  const s = calc(inv), c = s.customer, co = inv.snapshot ? s.company : db.company, draft = inv.status === 'draft';
  const legal = [
    `${esc(co.name)} · Org.nr ${esc(co.orgNr || '–')} · Momsreg.nr ${esc(co.vatNr || '–')}`,
    co.fTax ? 'Godkänd för F-skatt' : '',
    `${esc(co.address || '–')}, ${esc(co.city)} · Bankgiro ${esc(co.bankgiro || '–')}${co.email ? ' · ' + esc(co.email) : ''}${co.phone ? ' · ' + esc(co.phone) : ''}`,
    `Betalningsvillkor ${co.paymentDays} dagar · ${esc(co.interest)}`,
    s.reverse ? `<b>Omvänd betalningsskyldighet.</b> Köparens momsreg.nr ${esc(c.vatNr || 'saknas')}` : '',
    s.rot.total ? `ROT-avdrag, typ av arbete: El. ${inv.rot.housing === 'brf' ? `BRF org.nr ${esc(inv.rot.brfOrgNr)}, lgh ${esc(inv.rot.apartment)}` : `Fastighet ${esc(inv.rot.property)}`}. ${s.rot.buyers.map(b => `${esc(b.name)} ${esc(b.pnr)}: ${money(b.amount, 2)} kr`).join('; ')}. Om Skatteverket inte medger avdraget betalar kunden mellanskillnaden.` : ''
  ].filter(Boolean);
  return `${backbar(`fakturor/${inv.id}`, draft ? 'Förhandsgranskning' : `Faktura ${esc(inv.number)}`)}
  <div class="preview-document">
    <header class="doc-header"><div class="doc-title"><h3>Faktura</h3>${draft ? '<p class="doc-draft">UTKAST · EJ UTFÄRDAD</p>' : ''}</div><div class="doc-logo"><img src="assets/kragsta-elektriska.svg" width="112" height="55" alt="${esc(co.name)}"></div></header>
    <div class="doc-cols"><p><b>${esc(c.name)}</b><br>${esc(c.address)}<br>${esc(c.city)}${c.type === 'company' && c.orgNr ? `<br>Org.nr ${esc(c.orgNr)}` : ''}${c.vatNr ? `<br>Momsreg.nr ${esc(c.vatNr)}` : ''}</p>
    <p>Fakturanummer: ${esc(inv.number || '–')}<br>Fakturadatum: ${esc(inv.issuedDate || '–')}<br>Förfallodatum: ${esc(inv.dueDate || '–')}<br>Jobb: #${s.job.no}</p></div>
    <hr><p><b>${esc(s.job.title)}</b><br>Utfört ${esc(s.job.firstDate)}${s.job.firstDate !== s.job.date ? ` – ${esc(s.job.date)}` : ''} · ${esc(c.address)}</p>
    ${s.lines.map(l => `<div class="totals-row"><span>${esc(l.text)} · ${money(l.qty, Number.isInteger(l.qty) ? 0 : 2)} ${esc(l.unit)} × ${money(l.price, 2)} kr</span><span>${money(l.amount, 2)}</span></div>`).join('')}
    <hr><div class="totals-row"><span>Summa exkl. moms</span><span>${money(s.net, 2)} kr</span></div>
    <div class="totals-row"><span>${s.reverse ? 'Moms 0 % · omvänd betalningsskyldighet' : 'Moms 25 % på ' + money(s.net, 2) + ' kr'}</span><span>${money(s.vat, 2)} kr</span></div>
    ${s.rot.total ? `<div class="totals-row"><span>ROT-avdrag</span><span>−${money(s.rot.total, 2)} kr</span></div>` : ''}
    <div class="totals-row"><span>Att betala</span><span>${money(s.total, 2)} kr</span></div>
    <hr>${legal.map(l => `<p class="doc-legal">${l}</p>`).join('')}
  </div>
  <div class="no-print"><button class="btn btn-primary block" data-action="print">${icon('print')}Skriv ut / spara som PDF</button></div>`;
}

function rotCase(id) {
  const inv = getInvoice(id); if (!inv || !inv.rot || !inv.snapshot) return notFound();
  const s = inv.snapshot, pay = inv.payment, ready = Boolean(pay?.electronic), d = inv.rot;
  const st = inv.rotCase?.requested ? status('Begäran skickad', 'planned') : ready ? status('Redo att begära', 'lemon') : pay ? status('Kan inte begäras', 'warning') : status('Väntar på betalning', 'warning');
  const rows = [
    ['Typ av arbete', 'El'],
    ['Bostad', d.housing === 'brf' ? `Bostadsrätt · BRF ${esc(d.brfOrgNr)} · lgh ${esc(d.apartment)}` : `Fastighet ${esc(d.property)}`],
    ...s.rot.buyers.map((b, i) => [`Köpare ${i + 1}`, `${esc(b.name)} · ${esc(maskPnr(b.pnr))} · ${money(b.amount, 2)} kr`]),
    ['Arbetade timmar', duration(s.hours)],
    ['Arbete inkl. moms', `${money(s.labor * 1.25, 2)} kr`],
    ['Material inkl. moms', `${money(s.material * 1.25, 2)} kr`],
    ['Övrigt inkl. moms', `${money(s.travel * 1.25, 2)} kr`],
    ['Betalt av kunden', pay ? `${money(s.total, 2)} kr · ${esc(pay.date)}` : '–'],
    ['Begärt belopp', `${money(s.rot.total, 2)} kr`],
    ['Sista dag att begära', pay ? rotDeadline(pay.date) : '31 januari året efter betalningen']
  ];
  return `${backbar(`fakturor/${inv.id}`, 'ROT-ärende')}${heading('ROT-ärende', `Faktura ${esc(inv.number)} · ${esc(s.customer.name)}`)}${st}
  <div class="invoice-table" style="margin-top:18px">${rows.map(([k, v]) => `<div class="track-row"><div><b>${k}</b></div><span>${v}</span></div>`).join('')}</div>
  ${pay && !pay.electronic ? '<p class="validation">Kontant betalning ger inte rätt till ROT.</p>' : ''}
  ${!pay ? `<button class="btn btn-primary block" data-action="payment" data-id="${inv.id}">${icon('check')}Registrera betalning</button>` : ''}
  ${ready && !inv.rotCase?.requested ? `<form class="form" data-form="rot-request" data-id="${inv.id}"><label class="check-label"><input type="checkbox" name="subcontractors"><span>Underentreprenör eller inhyrd personal har använts</span></label><p class="form-hint">Krävs i begäran från 1 januari 2027 (prop. 2025/26:282).</p><label class="check-label"><input type="checkbox" required><span>Arbetet är slutfört och kunden har betalat elektroniskt.</span></label><button class="btn btn-primary block" type="submit">Markera begäran som skickad ${icon('send')}</button></form><p class="tiny-note">Begäran görs i Skatteverkets e-tjänst Rot och rut. Appen skickar inget.</p>` : ''}
  ${inv.rotCase?.requested ? `<p class="tiny-note">Markerad som skickad ${fmtDate(inv.rotCase.requested)}${inv.rotCase.subcontractors ? ' · underentreprenör/inhyrd personal' : ''}.</p>` : ''}`;
}

function companyScreen() {
  const c = db.company;
  return `${backbar('installningar', 'Inställningar')}${heading('Företagsuppgifter', 'Visas på varje faktura.')}
  <form class="form" data-form="company">
    <label>Företagsnamn<input name="name" required value="${esc(c.name)}"></label>
    <label>Organisationsnummer<input name="orgNr" required value="${esc(c.orgNr)}" placeholder="556677-8899"></label>
    <label>Momsregistreringsnummer<input name="vatNr" required value="${esc(c.vatNr)}" placeholder="SE556677889901"></label>
    <label class="check-label"><input type="checkbox" name="fTax" ${c.fTax ? 'checked' : ''}><span>Godkänd för F-skatt</span></label>
    <label>Adress<input name="address" required value="${esc(c.address)}"></label>
    <label>Postnummer och ort<input name="city" required value="${esc(c.city)}"></label>
    <label>Bankgiro<input name="bankgiro" required value="${esc(c.bankgiro)}" placeholder="123-4567"></label>
    <label>E-post<input name="email" type="email" value="${esc(c.email)}"></label>
    <label>Telefon<input name="phone" type="tel" value="${esc(c.phone)}"></label>
    <div class="form-split"><label>Nästa fakturanummer<input name="nextInvoiceNo" type="number" min="1" required value="${c.nextInvoiceNo}"></label><label>Betalningsvillkor, dagar<input name="paymentDays" type="number" min="0" max="90" required value="${c.paymentDays}"></label></div>
    <p class="validation" role="alert" hidden></p>
    <button class="btn btn-primary block" type="submit">Spara ${icon('check')}</button>
    <p class="form-hint">Fakturanummer tilldelas i obruten följd när en faktura utfärdas.</p>
  </form>`;
}

function ekpScreen() {
  const e = db.ekp, due = e.lastReview ? addDays(e.lastReview, 365) : null;
  const r = (ok, title, sub, action) => row({action, sym: ok ? 'check' : 'warning', late: !ok, title, sub});
  return `${backbar('installningar', 'Inställningar')}${heading('Egenkontroll&shy;program', '24 § elsäkerhetslagen, ELSÄK-FS 2017:3')}
  ${r(e.registered, 'Registrerad hos Elsäkerhetsverket', e.registered ? 'Ja' : 'Krävs för arbete på annans anläggning', 'ekp-edit')}
  ${r(Boolean(e.compliancePerson), 'Elinstallatör för regelefterlevnad', e.compliancePerson ? `${esc(e.compliancePerson)}${e.authorisation ? ' · ' + esc(e.authorisation) : ''}` : 'Ej angiven', 'ekp-edit')}
  ${r(Boolean(e.workTypes), 'Typer av arbete', esc(e.workTypes || 'Ej angivet'), 'ekp-edit')}
  ${r(Boolean(due && due >= today()), 'Årlig översyn', e.lastReview ? `Senast ${fmtDate(e.lastReview)} · nästa ${fmtDate(due)}` : 'Ingen registrerad', 'ekp-review')}
  <p class="tiny-note">Programmet ses över minst en gång per år och när verksamheten ändras (3 kap. 12–13 §§).</p>`;
}

function settingsScreen() {
  const s = db.settings;
  return `${backbar('idag')}${heading('Inställningar')}
  ${row({go: 'foretag', sym: 'invoice', title: 'Företagsuppgifter', sub: companyMissing(db.company).length ? 'Ofullständiga' : esc(db.company.name)})}
  ${row({go: 'egenkontrollprogram', sym: 'shield', title: 'Egenkontrollprogram'})}
  <div class="section-heading"><h3>Standardvärden</h3></div>
  <form class="form" data-form="settings">
    <label>Ditt namn<input name="ownerName" maxlength="60" value="${esc(s.ownerName)}"></label>
    <div class="form-split"><label>Timpris, kr exkl. moms<input name="hourRate" type="number" min="0" step="1" required value="${s.hourRate}"></label><label>Resa, kr exkl. moms<input name="travel" type="number" min="0" step="1" required value="${s.travel}"></label></div>
    <button class="btn btn-secondary block" type="submit">Spara ${icon('check')}</button>
    <p class="form-hint">Gäller nya jobb.</p>
  </form>
  <div class="section-heading"><h3>Data</h3></div>
  <p class="tiny-note">Sparas i den här webbläsaren (${db.customers.length} kunder, ${db.jobs.length} jobb, ${db.invoices.length} fakturor). Rensas webbläsardata försvinner den.</p>
  <button class="btn btn-secondary block" data-action="export">${icon('arrow')}Exportera säkerhetskopia</button>
  <label class="btn btn-secondary block file-button">${icon('plus')}Importera säkerhetskopia<input type="file" accept="application/json,.json" data-import hidden></label>
  <button class="btn btn-secondary block" data-action="confirm-example">Ladda exempeldata</button>
  <button class="text-button" data-action="confirm-erase">${icon('trash')}Radera all data</button>
  <a class="text-button" href="demo.html">${icon('info')}Om prototypen</a>`;
}

function notFound() { return `${backbar('idag')}${empty('warning', 'Hittades inte.')}`; }

/* ---------- Routing ---------- */
function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs] = raw.split('?');
  return {parts: path.split('/').filter(Boolean), query: Object.fromEntries(new URLSearchParams(qs || ''))};
}
function route() {
  const {parts: [a, b, c], query} = parseHash();
  const num = /^\d+$/;
  switch (a) {
    case 'kunder':
      if (b === 'ny') return ['customers', customerForm(null, query), 'customer-form'];
      if (num.test(b || '')) return ['customers', c === 'andra' ? customerForm(b, query) : customerDetail(b), 'customer'];
      return ['customers', customers(), 'customers'];
    case 'jobb':
      if (b === 'ny') return ['jobs', jobForm(null, query), 'job-form'];
      if (num.test(b || '')) {
        if (c === 'andra') return ['jobs', jobForm(b, query), 'job-form'];
        if (c === 'underlag') return ['jobs', tracking(b), 'tracking'];
        if (c === 'egenkontroll') return ['jobs', egenkontroll(b), 'egenkontroll'];
        return ['jobs', jobDetail(b), db.timer?.jobId === Number(b) ? 'job' : 'job-other'];
      }
      return ['jobs', jobList(query), 'jobs'];
    case 'planering': return ['jobs', planning(), 'planning'];
    case 'fakturor':
      if (num.test(b || '')) {
        if (c === 'dokument') return ['invoices', invoiceDocument(b), 'document'];
        if (c === 'rot') return ['invoices', rotCase(b), 'rot-case'];
        return ['invoices', invoiceDetail(b), 'invoice'];
      }
      return ['invoices', invoices(), 'invoices'];
    case 'installningar': return ['home', settingsScreen(), 'settings'];
    case 'foretag': return ['home', companyScreen(), 'company'];
    case 'egenkontrollprogram': return ['home', ekpScreen(), 'ekp'];
    default: return ['home', home(), 'home'];
  }
}

let lastRoute = null;
function render() {
  const app = document.getElementById('app');
  if (!db) { app.innerHTML = `<div class="phone app-shell"><main class="phone-content">${welcome()}</main></div>`; return; }
  const prevScroll = document.getElementById('content')?.scrollTop || 0;
  const [tab, html, screen] = route();
  const showStatus = db.timer && screen !== 'job';
  if (db.timer && !getJob(db.timer.jobId)) db.timer = null;
  app.innerHTML = `<div class="phone app-shell${db.timer ? ' has-running-timer' : ''}${showStatus ? ' has-timer-status' : ''}" data-phone-screen="${screen}">${showStatus ? timerHeader() : ''}<main class="phone-content${screen === 'home' ? ' home-screen' : ''}" id="content">${html}</main>${nav(tab)}</div>`;
  const content = document.getElementById('content');
  if (lastRoute === location.hash) content.scrollTop = prevScroll;
  lastRoute = location.hash;
}
function nav(active) {
  return `<nav class="phone-nav no-print" aria-label="Huvudmeny">${[['idag', 'home', 'home', 'Idag'], ['jobb', 'jobs', 'jobs', 'Jobb'], ['kunder', 'customers', 'users', 'Kunder'], ['fakturor', 'invoices', 'invoice', 'Fakturor']].map(([to, id, i, l]) => `<button data-go="${to}" class="${active === id ? 'active' : ''}" ${active === id ? 'aria-current="page"' : ''}>${icon(i)}<span>${l}</span></button>`).join('')}</nav>`;
}
const go = to => { if (location.hash === '#/' + to) render(); else location.hash = '#/' + to; };
const commit = (msg) => { save(); closeSheet(); render(); if (msg) toast(msg); };

/* ---------- Ark och notiser ---------- */
function toast(msg) {
  const p = document.querySelector('.app-shell'); p.querySelector('.toast')?.remove();
  const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = msg; p.append(el);
  setTimeout(() => el.remove(), 3500);
}
function showSheet(title, content) {
  closeSheet();
  const p = document.querySelector('.app-shell');
  const el = document.createElement('div'); el.className = 'sheet-backdrop';
  el.innerHTML = `<section class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header><h3>${title}</h3><button class="icon-button" data-action="close-sheet" aria-label="Stäng">${icon('close')}</button></header>${content}</section>`;
  p.append(el);
  el.addEventListener('click', e => { if (e.target === el) closeSheet(); });
  requestAnimationFrame(() => el.querySelector('input:not([type=hidden]),select,textarea,button')?.focus());
  const outside = [...p.children].filter(n => n !== el); outside.forEach(n => n.inert = true); el._outside = outside;
}
function closeSheet() { const el = document.querySelector('.sheet-backdrop'); if (!el) return; el._outside?.forEach(n => n.inert = false); el.remove(); }
const confirmSheet = (title, text, action, id, label) => showSheet(title, `<p>${text}</p><button class="btn btn-primary block" data-action="${action}" ${id ? `data-id="${id}"` : ''}>${label}</button><button class="btn btn-secondary block" data-action="close-sheet" style="margin-top:8px">Avbryt</button>`);

function stopTimer() {
  const t = db.timer; if (!t) return null;
  const job = getJob(t.jobId); db.timer = null;
  if (!job) return null;
  const hours = Math.max(1, Math.round((Date.now() - t.start) / 60000)) / 60;
  job.timeEntries.push({id: newId(), date: today(), hours, description: 'Timer'});
  return {job, hours};
}

/* ---------- Åtgärder ---------- */
const actions = {
  'start-example'() { exampleData(); location.hash = '#/idag'; render(); },
  'start-empty'() { db = emptyData(); save(); location.hash = '#/foretag'; render(); toast('Fyll i företagsuppgifterna först.'); },
  'close-sheet'() { closeSheet(); },
  week(b) { ui.weekStart = addDays(ui.weekStart, Number(b.dataset.step)); ui.day = ui.weekStart; render(); },
  day(b) { ui.day = b.dataset.day; render(); },
  timer(b) {
    const id = Number(b.dataset.id);
    if (db.timer?.jobId === id) { const r = stopTimer(); commit(`${duration(r.hours)} sparad på jobbet.`); return; }
    const prev = stopTimer();
    db.timer = {jobId: id, start: Date.now()};
    const job = getJob(id); if (job.status === 'planned') job.status = 'active';
    commit(prev ? `Timern på "${prev.job.title}" stoppades och sparades.` : 'Timern är startad.');
  },
  'add-time'(b) {
    showSheet('Lägg till tid', `<form class="form" data-form="time" data-id="${b.dataset.id}"><label>Arbete<input name="description" required maxlength="80"></label><label>Datum<input name="date" type="date" value="${today()}" required></label><div class="form-split"><label>Timmar<input name="hours" type="number" min="0" max="24" step="1" value="1" required inputmode="numeric"></label><label>Minuter<input name="minutes" type="number" min="0" max="59" step="1" value="0" required inputmode="numeric"></label></div><p class="validation" role="alert" hidden></p><button class="btn btn-primary block" type="submit">Spara ${icon('check')}</button></form>`);
  },
  'remove-time'(b) { const j = getJob(b.dataset.job); j.timeEntries = j.timeEntries.filter(t => t.id !== Number(b.dataset.id)); commit('Tidsraden är borttagen.'); },
  'edit-material'(b) {
    const j = getJob(b.dataset.job), m = j.materials.find(x => x.id === Number(b.dataset.id));
    const units = ['st', 'm', 'förp', 'tim', 'kg'];
    showSheet(m ? 'Ändra material' : 'Lägg till material', `<form class="form" data-form="material" data-job="${j.id}" data-id="${m?.id || ''}"><label>Benämning<input name="name" required maxlength="80" value="${esc(m?.name || '')}"></label><div class="form-split"><label>Antal<input name="qty" type="number" min="0.01" step="0.01" value="${m?.qty || 1}" required inputmode="decimal"></label><label>Enhet<select name="unit">${units.map(u => `<option ${m?.unit === u ? 'selected' : ''}>${u}</option>`).join('')}</select></label></div><label>Pris per enhet, kr exkl. moms<input name="price" type="number" min="0" step="0.01" required inputmode="decimal" value="${m?.price ?? ''}"></label><button class="btn btn-primary block" type="submit">Spara ${icon('check')}</button>${m ? `<button type="button" class="text-button" data-action="remove-material" data-job="${j.id}" data-id="${m.id}">${icon('trash')}Ta bort</button>` : ''}</form>`);
  },
  'remove-material'(b) { const j = getJob(b.dataset.job); j.materials = j.materials.filter(m => m.id !== Number(b.dataset.id)); commit('Materialraden är borttagen.'); },
  'edit-prices'(b) { const j = getJob(b.dataset.id); showSheet('Pris', `<form class="form" data-form="prices" data-id="${j.id}"><label>Timpris, kr exkl. moms<input name="hourRate" type="number" min="0" step="1" required value="${j.hourRate}"></label><label>Resa och servicebil, kr exkl. moms<input name="travel" type="number" min="0" step="1" required value="${j.travel || 0}"></label><button class="btn btn-primary block" type="submit">Spara ${icon('check')}</button></form>`); },
  'job-done'(b) { const j = getJob(b.dataset.id); if (db.timer?.jobId === j.id) stopTimer(); j.status = 'done'; commit('Jobbet är markerat som klart.'); },
  'create-invoice'(b) {
    const j = getJob(b.dataset.id);
    if (db.timer?.jobId === j.id) stopTimer();
    if (j.status !== 'invoiced') j.status = 'done';
    const inv = {id: newId(), jobId: j.id, customerId: j.customerId, status: 'draft', rot: null};
    db.invoices.push(inv); save(); go(`fakturor/${inv.id}`);
  },
  'delete-invoice'(b) { confirmSheet('Ta bort utkast', 'Utkastet tas bort. Jobbet och underlaget finns kvar.', 'delete-invoice-ok', b.dataset.id, 'Ta bort'); },
  'delete-invoice-ok'(b) { const inv = getInvoice(b.dataset.id); db.invoices = db.invoices.filter(i => i !== inv); save(); closeSheet(); go(`jobb/${inv.jobId}`); },
  'delete-job'(b) { confirmSheet('Ta bort jobb', 'Jobbet, tiden, materialet och egenkontrollen tas bort.', 'delete-job-ok', b.dataset.id, 'Ta bort'); },
  'delete-job-ok'(b) { const id = Number(b.dataset.id); if (db.timer?.jobId === id) db.timer = null; db.jobs = db.jobs.filter(j => j.id !== id); db.invoices = db.invoices.filter(i => i.jobId !== id); save(); closeSheet(); go('jobb'); toast('Jobbet är borttaget.'); },
  'delete-customer'(b) {
    const id = Number(b.dataset.id);
    if (db.jobs.some(j => j.customerId === id)) { toast('Kunden har jobb och kan inte tas bort.'); return; }
    confirmSheet('Ta bort kund', 'Kunden tas bort.', 'delete-customer-ok', id, 'Ta bort');
  },
  'delete-customer-ok'(b) { db.customers = db.customers.filter(c => c.id !== Number(b.dataset.id)); save(); closeSheet(); go('kunder'); toast('Kunden är borttagen.'); },
  review(b) {
    const inv = getInvoice(b.dataset.id), s = calc(inv), p = ekProgress(getJob(inv.jobId).ek), missing = companyMissing(db.company);
    if (missing.length) { toast(`Fyll i företagsuppgifter: ${missing.join(', ')}.`); go('foretag'); return; }
    if (s.reverse && !validVatNr(s.customer.vatNr)) { toast('Kundens momsregistreringsnummer saknas.'); return; }
    showSheet('Utfärda faktura', `<p>${esc(s.customer.name)} · ${money(s.total, 2)} kr<br>Fakturanummer ${new Date().getFullYear()}-${String(db.company.nextInvoiceNo).padStart(3, '0')}. Efter utfärdande kan fakturan inte ändras.</p><form class="form" data-form="issue" data-id="${inv.id}"><label class="check-label"><input type="checkbox" required><span>Jag har granskat rader och belopp.</span></label>${p.complete ? '' : `<label class="check-label"><input type="checkbox" required><span>Egenkontrollen är inte signerad (${p.answered} av ${p.total}).</span></label>`}<button type="submit" class="btn btn-primary block">Utfärda ${icon('check')}</button></form>`);
  },
  payment(b) {
    const inv = getInvoice(b.dataset.id);
    showSheet('Registrera betalning', `<p>${esc(inv.snapshot.customer.name)} · ${money(inv.snapshot.total, 2)} kr</p><form class="form" data-form="payment" data-id="${inv.id}"><label>Betaldatum<input type="date" name="date" required value="${today()}"></label><label>Betalsätt<select name="method">${PAYMENT_METHODS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></label>${inv.rot ? '<p class="form-hint">ROT kräver elektronisk betalning.</p>' : ''}<button class="btn btn-primary block" type="submit">Spara ${icon('check')}</button></form>`);
  },
  reminded(b) { const inv = getInvoice(b.dataset.id); inv.remindedAt = today(); save(); setTimeout(render, 300); },
  print() { window.print(); },
  rot(b) {
    const inv = getInvoice(b.dataset.id), c = getCustomer(inv.customerId);
    if (c.type !== 'private') { showSheet('ROT-avdrag', `<p>ROT-avdrag gäller bara privatpersoner.</p><button class="btn btn-primary block" data-action="close-sheet">OK</button>`); return; }
    const d = inv.rot || {housing: 'house', buyers: [{name: c.name, pnr: '', share: 100, used: 0}]}, bs = d.buyers;
    const buyer = n => `<fieldset class="ek-choice"><legend>Köpare ${n + 1}${n ? ' <span>(valfritt)</span>' : ''}</legend><label>Namn<input name="name${n}" ${n ? '' : 'required'} maxlength="80" value="${esc(bs[n]?.name || '')}"></label><label>Personnummer<input name="pnr${n}" ${n ? '' : 'required'} inputmode="numeric" placeholder="ÅÅÅÅMMDD-XXXX" maxlength="13" value="${esc(bs[n]?.pnr || '')}"></label><div class="form-split"><label>Andel %<input name="share${n}" type="number" min="0" max="100" value="${bs[n]?.share ?? (n ? 0 : 100)}"></label><label>Redan använt i år, kr<input name="used${n}" type="number" min="0" max="${ROT_RULES.capPerPerson}" value="${bs[n]?.used || 0}"></label></div></fieldset>`;
    showSheet('ROT-avdrag', `<p>30 % av arbetskostnaden inkl. moms, högst ${money(ROT_RULES.capPerPerson)} kr per person och år. Material och resor ingår inte.</p><form class="form" data-form="rot" data-id="${inv.id}"><label>Bostad<select name="housing"><option value="house" ${d.housing !== 'brf' ? 'selected' : ''}>Småhus / ägarlägenhet</option><option value="brf" ${d.housing === 'brf' ? 'selected' : ''}>Bostadsrätt</option></select></label><label>Fastighetsbeteckning <span>(småhus)</span><input name="property" maxlength="80" placeholder="Mölndal Eken 1:23" value="${esc(d.property || '')}"></label><div class="form-split"><label>BRF:ens org.nr<input name="brfOrgNr" maxlength="11" value="${esc(d.brfOrgNr || '')}"></label><label>Lägenhetsnr<input name="apartment" maxlength="10" value="${esc(d.apartment || '')}"></label></div>${buyer(0)}${buyer(1)}<label class="check-label"><input type="checkbox" required><span>Kunden äger och bor i bostaden, och arbetet är rotarbete.</span></label><p class="validation" role="alert" hidden></p><button type="submit" class="btn btn-primary block">Spara</button>${inv.rot ? `<button class="text-button" type="button" data-action="remove-rot" data-id="${inv.id}">Ta bort ROT-avdrag</button>` : ''}</form>`);
  },
  'remove-rot'(b) { getInvoice(b.dataset.id).rot = null; commit(); },
  'ek-item'(b) {
    const i = EK_ITEMS.find(x => x.id === b.dataset.id), j = getJob(b.dataset.job), r = j.ek.answers[i.id] || {};
    showSheet(i.label, `<p>${esc(i.help)}${i.ref ? `<br><small>${esc(i.ref)}</small>` : ''}</p><form class="form" data-form="ek-item" data-job="${j.id}" data-id="${i.id}"><fieldset class="ek-choice"><legend class="sr-only">Resultat</legend>${[['ok', 'Utfört, OK'], ['na', 'Ej aktuellt'], ['avvikelse', 'Avvikelse']].map(([v, l]) => `<label class="check-label"><input type="radio" name="status" value="${v}" required ${r.status === v ? 'checked' : ''}><span>${l}</span></label>`).join('')}</fieldset>${i.unit ? `<label>Mätvärde (${esc(i.unit)})<input name="value" inputmode="decimal" maxlength="20" value="${esc(r.value || '')}"></label>` : ''}<label>Anteckning <span>(krävs vid avvikelse)</span><textarea name="note" maxlength="300">${esc(r.note || '')}</textarea></label><p class="validation" role="alert" hidden></p><button class="btn btn-primary block" type="submit">Spara ${icon('check')}</button></form>`);
  },
  'ek-sign'(b) { showSheet('Signera egenkontroll', `<form class="form" data-form="ek-sign" data-id="${b.dataset.id}"><label>Namn<input name="by" required maxlength="80" value="${esc(db.settings.ownerName)}"></label><label class="check-label"><input type="checkbox" required><span>Kontrollen är utförd enligt företagets egenkontrollprogram.</span></label><button class="btn btn-primary block" type="submit">Signera ${icon('check')}</button></form>`); },
  'ekp-edit'() { const e = db.ekp; showSheet('Egenkontrollprogram', `<form class="form" data-form="ekp"><label class="check-label"><input type="checkbox" name="registered" ${e.registered ? 'checked' : ''}><span>Registrerad hos Elsäkerhetsverket</span></label><label>Elinstallatör för regelefterlevnad<input name="compliancePerson" maxlength="80" value="${esc(e.compliancePerson)}"></label><label>Auktorisation<input name="authorisation" maxlength="40" placeholder="AB, B eller A" value="${esc(e.authorisation)}"></label><label>Typer av elinstallationsarbete<textarea name="workTypes" maxlength="300">${esc(e.workTypes)}</textarea></label><button class="btn btn-primary block" type="submit">Spara ${icon('check')}</button></form>`); },
  'ekp-review'() { showSheet('Årlig översyn', `<form class="form" data-form="ekp-review"><label>Datum<input type="date" name="date" required value="${today()}"></label><button class="btn btn-primary block" type="submit">Registrera ${icon('check')}</button></form>`); },
  export() {
    const blob = new Blob([JSON.stringify(db, null, 2)], {type: 'application/json'});
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `kragsta-backup-${today()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  'confirm-example'() { confirmSheet('Ladda exempeldata', 'All nuvarande data ersätts med exempeldata.', 'load-example', null, 'Ersätt med exempeldata'); },
  'load-example'() { exampleData(); closeSheet(); go('idag'); toast('Exempeldata är inläst.'); },
  'confirm-erase'() { confirmSheet('Radera all data', 'Alla kunder, jobb och fakturor raderas från webbläsaren.', 'erase', null, 'Radera'); },
  erase() { localStorage.removeItem(KEY); db = null; location.hash = ''; render(); }
};

/* ---------- Formulär ---------- */
const forms = {
  customer(f, d, fail) {
    if (d.type === 'company' && d.reverseCharge && !validVatNr(d.vatNr)) return fail('Omvänd byggmoms kräver momsregistreringsnummer (SE + 10 siffror + 01).');
    const fields = {type: d.type, name: d.name.trim(), email: d.email.trim(), phone: d.phone.trim(), address: d.address.trim(), city: d.city.trim(),
      orgNr: d.type === 'company' ? d.orgNr.trim() : '', vatNr: d.type === 'company' ? d.vatNr.replace(/\s/g, '').toUpperCase() : '', reverseCharge: d.type === 'company' && Boolean(d.reverseCharge)};
    let id = Number(f.dataset.id);
    if (id) Object.assign(getCustomer(id), fields); else { id = newId(); db.customers.push({id, ...fields}); }
    save();
    go(f.dataset.return === 'jobb' ? `jobb/ny?kund=${id}` : `kunder/${id}`);
    toast('Kunden är sparad.');
  },
  job(f, d, fail) {
    if (d.end <= d.time) return fail('Sluttiden måste vara efter starttiden.');
    const fields = {customerId: Number(d.customerId), title: d.title.trim(), date: d.date, time: d.time, end: d.end, description: d.description.trim()};
    let id = Number(f.dataset.id);
    if (id) { const j = getJob(id); Object.assign(j, fields); const inv = invoiceForJob(j); if (inv && inv.status === 'draft') inv.customerId = j.customerId; }
    else { const j = newJob(fields); db.jobs.push(j); id = j.id; }
    save(); go(`jobb/${id}`); toast('Jobbet är sparat.');
  },
  time(f, d, fail) {
    const h = Number(d.hours) + Number(d.minutes) / 60;
    if (h <= 0 || h > 24) return fail('Ange mellan 1 minut och 24 timmar.');
    const j = getJob(f.dataset.id); j.timeEntries.push({id: newId(), date: d.date, hours: h, description: d.description.trim()});
    if (j.status === 'planned') j.status = 'active';
    commit('Tiden är sparad.');
  },
  material(f, d) {
    const j = getJob(f.dataset.job), id = Number(f.dataset.id);
    const m = {id: id || newId(), name: d.name.trim(), qty: Number(d.qty), unit: d.unit, price: Number(d.price)};
    const i = j.materials.findIndex(x => x.id === id);
    if (i >= 0) j.materials[i] = m; else j.materials.push(m);
    if (j.status === 'planned') j.status = 'active';
    commit('Materialet är sparat.');
  },
  prices(f, d) { Object.assign(getJob(f.dataset.id), {hourRate: Number(d.hourRate), travel: Number(d.travel)}); commit('Priset är sparat.'); },
  issue(f) { const inv = getInvoice(f.dataset.id); issue(inv); commit(`Faktura ${inv.number} är utfärdad.`); },
  payment(f, d) {
    const inv = getInvoice(f.dataset.id), m = PAYMENT_METHODS.find(p => p[0] === d.method);
    inv.payment = {date: d.date, method: d.method, electronic: m[2]}; inv.status = 'paid';
    save(); closeSheet();
    if (inv.rot) { go(`fakturor/${inv.id}/rot`); toast(m[2] ? 'Betald. ROT kan begäras.' : 'Kontant betalning ger inte rätt till ROT.'); }
    else { render(); toast('Fakturan är markerad som betald.'); }
  },
  rot(f, d, fail) {
    const buyers = [0, 1].map(n => ({name: (d['name' + n] || '').trim(), pnr: (d['pnr' + n] || '').trim(), share: Number(d['share' + n]) || 0, used: Number(d['used' + n]) || 0})).filter(b => b.name || b.pnr);
    if (d.housing === 'brf' && (!d.brfOrgNr || !d.apartment)) return fail('Ange BRF:ens organisationsnummer och lägenhetsnummer.');
    if (d.housing !== 'brf' && !d.property) return fail('Ange fastighetsbeteckning.');
    if (buyers.some(b => !b.name || !validPnr(b.pnr))) return fail('Kontrollera namn och personnummer (ÅÅÅÅMMDD-XXXX).');
    if (buyers.reduce((a, b) => a + b.share, 0) !== 100) return fail('Andelarna ska bli 100 % tillsammans.');
    const inv = getInvoice(f.dataset.id);
    inv.rot = {housing: d.housing, property: d.property, brfOrgNr: d.brfOrgNr, apartment: d.apartment, buyers: buyers.map(b => ({...b, pnr: b.pnr.replace(/^(\d{8})(\d{4})$/, '$1-$2')}))};
    const r = calc(inv).rot;
    commit(r.buyers.some(b => b.capped) ? 'Avdraget är begränsat av taket på 50 000 kr.' : 'ROT-avdraget är tillagt.');
  },
  'rot-request'(f, d) { getInvoice(f.dataset.id).rotCase = {requested: today(), subcontractors: Boolean(d.subcontractors)}; commit('Begäran är markerad som skickad.'); },
  'ek-item'(f, d, fail) {
    if (d.status === 'avvikelse' && !d.note?.trim()) return fail('Beskriv avvikelsen och vem som åtgärdar den.');
    const j = getJob(f.dataset.job);
    j.ek.answers[f.dataset.id] = {status: d.status, value: d.value || '', note: (d.note || '').trim()};
    j.ek.signedAt = null; j.ek.signedBy = '';
    commit();
  },
  'ek-sign'(f, d) { const j = getJob(f.dataset.id); j.ek.signedBy = d.by; j.ek.signedAt = today(); commit('Egenkontrollen är signerad.'); },
  ekp(f, d) { Object.assign(db.ekp, {registered: Boolean(d.registered), compliancePerson: d.compliancePerson, authorisation: d.authorisation, workTypes: d.workTypes}); commit(); },
  'ekp-review'(f, d) { db.ekp.lastReview = d.date; commit('Översynen är registrerad.'); },
  company(f, d, fail) {
    if (!validVatNr(d.vatNr)) return fail('Momsregistreringsnummer: SE + 10 siffror + 01.');
    Object.assign(db.company, {...d, vatNr: d.vatNr.replace(/\s/g, '').toUpperCase(), fTax: Boolean(d.fTax), nextInvoiceNo: Number(d.nextInvoiceNo), paymentDays: Number(d.paymentDays)});
    commit('Företagsuppgifterna är sparade.');
  },
  settings(f, d) { Object.assign(db.settings, {ownerName: d.ownerName.trim(), hourRate: Number(d.hourRate), travel: Number(d.travel)}); commit('Sparat.'); }
};

/* ---------- Händelser ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go],[data-action],[data-ui]'); if (!b) return;
  if (b.dataset.action) {
    if (b.tagName !== 'A') e.preventDefault();
    if (b.disabled) return;
    actions[b.dataset.action]?.(b);
    return;
  }
  if (b.dataset.go) { e.preventDefault(); go(b.dataset.go); return; }
  if (b.dataset.ui) { ui[b.dataset.ui] = b.dataset.value; render(); }
});
document.addEventListener('submit', e => {
  const f = e.target; if (!f.matches('[data-form]')) return;
  e.preventDefault(); if (!f.reportValidity()) return;
  const d = Object.fromEntries(new FormData(f));
  const fail = msg => { const el = f.querySelector('.validation'); if (el) { el.textContent = msg; el.hidden = false; } else toast(msg); };
  forms[f.dataset.form]?.(f, d, fail);
});
document.addEventListener('input', e => {
  if (!e.target.matches('[data-search]')) return;
  const pos = e.target.selectionStart; ui.search = e.target.value; render();
  const inp = document.querySelector('[data-search]'); inp?.focus(); inp?.setSelectionRange(pos, pos);
});
document.addEventListener('change', e => {
  if (!e.target.matches('[data-import]')) return;
  const file = e.target.files[0]; if (!file) return;
  file.text().then(text => {
    const data = JSON.parse(text);
    if (!Array.isArray(data.customers) || !Array.isArray(data.jobs) || !Array.isArray(data.invoices) || !data.company) throw new Error('format');
    db = data; save(); go('idag'); toast('Säkerhetskopian är inläst.');
  }).catch(() => toast('Filen kunde inte läsas som en säkerhetskopia.'));
});
document.addEventListener('keydown', e => {
  const dialog = document.querySelector('.sheet'); if (!dialog) return;
  if (e.key === 'Escape') { e.preventDefault(); closeSheet(); }
  if (e.key === 'Tab') {
    const all = [...dialog.querySelectorAll('button,input,select,textarea,a[href]')].filter(n => !n.disabled);
    const first = all[0], last = all[all.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
window.addEventListener('hashchange', () => { closeSheet(); render(); });
window.addEventListener('storage', e => { if (e.key === KEY) { db = load(); render(); } });
setInterval(() => { if (db?.timer) document.querySelectorAll('[data-timer]').forEach(el => el.textContent = timerText()); }, 1000);
render();
