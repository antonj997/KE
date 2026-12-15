/* Regelstöd: fakturakrav, omvänd byggmoms, ROT och egenkontroll.
   Sammanställt december 2026 från källorna i docs/regelverk.md. Inte juridisk rådgivning. */

// ROT för beskattningsår 2026 (oförändrat 2027 enligt beslut i november 2026).
const ROT_RULES = {rate: 0.30, capPerPerson: 50000, vatRate: 0.25};
const VAT_RATE = 0.25;
const PAYMENT_METHODS = [
  ['bankgiro', 'Bankgiro / bankinbetalning', true],
  ['swish', 'Swish', true],
  ['kort', 'Kort', true],
  ['kontant', 'Kontant', false]
];

// Egenkontroll per jobb enligt Elsäkerhetsverkets mall (ELSÄK-FS 2017:3, 3 kap. 8–11 §§).
// Provningspunkterna motsvarar verifieringen i SS 436 40 00 del 6. "Praxis" = branschsed, inte föreskriftskrav.
const EK_SECTIONS = [
  {id: 'fore', title: 'Före arbetet', ref: 'ELSÄK-FS 2017:3, 3 kap. 8–10 §§', items: [
    {id: 'kannedom', label: 'Anläggningskännedom', help: 'Befintlig anläggning, matning, skyddsåtgärd och jordningssystem är klarlagda.'},
    {id: 'krav', label: 'Kravbestämning', help: 'Gällande krav och standarder är bestämda.'},
    {id: 'bemanning', label: 'Rätt person gör jobbet', help: 'Utföraren har auktorisation eller omfattas av egenkontrollprogrammet.'},
    {id: 'omfattning', label: 'Kontrollens omfattning bestämd', help: 'Kontroller och mätningar är bestämda innan arbetet börjar.'},
    {id: 'sakerhet', label: 'Säkert arbete', help: 'Frånkopplat, låst och spänningslöshet kontrollerad.', ref: 'Praxis, SS-EN 50110-1'}
  ]},
  {id: 'kontroll', title: 'Kontroll före idrifttagning', ref: 'ELSÄK-FS 2017:3, 3 kap. 10–11 §§ · SS 436 40 00 del 6', items: [
    {id: 'okular', label: 'Okulär kontroll', help: 'Utförande, kapslingar och skydd mot direkt beröring.'},
    {id: 'kontinuitet', label: 'Kontinuitet i skyddsledare', help: 'Skyddsledare och potentialutjämning.', unit: 'Ω'},
    {id: 'isolation', label: 'Isolationsresistans', help: 'Mellan ledare och mot jord.', unit: 'MΩ'},
    {id: 'polaritet', label: 'Polaritet och fasföljd', help: 'Fas, neutral och skyddsledare rätt anslutna.'},
    {id: 'frankoppling', label: 'Automatisk frånkoppling', help: 'Felslingans impedans eller kortslutningsström.', unit: 'Ω'},
    {id: 'jfb', label: 'Jordfelsbrytare', help: 'Funktion och utlösningstid.', unit: 'ms'},
    {id: 'funktion', label: 'Funktionsprov', help: 'Uttag, brytare och apparater fungerar.'}
  ]},
  {id: 'dok', title: 'Dokumentation och överlämning', ref: 'ELSÄK-FS 2022:1, 3 kap. 6 § · ELSÄK-FS 2017:3, 3 kap. 11 §', items: [
    {id: 'markning', label: 'Märkning', help: 'Central och gruppförteckning är märkta.'},
    {id: 'brister', label: 'Fel och brister hanterade', help: 'Åtgärdade, eller dokumenterade med vem som åtgärdar.'},
    {id: 'innehavare', label: 'Innehavaren informerad', help: 'Dokumentation lämnad och brister utanför uppdraget påtalade.', ref: 'Praxis'}
  ]}
];
const EK_ITEMS = EK_SECTIONS.flatMap(s => s.items);
const ekStatusLabel = s => ({ok: 'Utfört', na: 'Ej aktuellt', avvikelse: 'Avvikelse'})[s] || 'Ej gjort';

function ekProgress(ek) {
  const a = ek?.answers || {};
  const answered = EK_ITEMS.filter(i => a[i.id]?.status).length;
  const deviations = EK_ITEMS.filter(i => a[i.id]?.status === 'avvikelse');
  return {answered, total: EK_ITEMS.length, deviations, complete: answered === EK_ITEMS.length && Boolean(ek?.signedAt)};
}

// ROT: 30 % av arbetskostnaden inkl. moms, fördelat på köparna och begränsat av varje köpares kvarvarande utrymme.
function rotBreakdown(laborExVat, details) {
  if (!details) return {total: 0, buyers: []};
  const base = laborExVat * (1 + ROT_RULES.vatRate) * ROT_RULES.rate;
  const buyers = details.buyers.map(b => {
    const wanted = base * b.share / 100;
    const room = Math.max(0, ROT_RULES.capPerPerson - (Number(b.used) || 0));
    return {...b, amount: Math.round(Math.min(wanted, room) * 100) / 100, capped: wanted > room};
  });
  return {total: buyers.reduce((a, b) => a + b.amount, 0), buyers};
}

const maskPnr = p => p ? `${p.slice(0, 8)}-****` : '';
function validPnr(p) {
  const m = /^(\d{8})-?(\d{4})$/.exec(String(p).trim());
  if (!m) return false;
  const digits = (m[1].slice(2) + m[2]).split('').map(Number);
  const sum = digits.reduce((a, d, i) => { const v = i % 2 === 0 ? d * 2 : d; return a + (v > 9 ? v - 9 : v); }, 0);
  return sum % 10 === 0;
}
const validVatNr = v => /^SE\d{10}01$/.test(String(v || '').replace(/\s/g, '').toUpperCase());
const rotDeadline = payDate => `${Number(payDate.slice(0, 4)) + 1}-01-31`;

function companyMissing(c) {
  return [['orgNr', 'organisationsnummer'], ['vatNr', 'momsregistreringsnummer'], ['address', 'företagsadress'], ['bankgiro', 'bankgiro']]
    .filter(([k]) => !c[k]).map(([, l]) => l);
}
