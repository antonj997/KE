/* Regelstöd för prototypen: fakturakrav, omvänd byggmoms, ROT och egenkontroll.
   Sammanställt december 2026 från källorna i docs/regelverk.md. Inte juridisk rådgivning:
   belopp, procentsatser och krav måste kontrolleras mot Skatteverket och Elsäkerhetsverket. */

// ROT gäller beskattningsår 2026 (och oförändrat 2027 enligt beslut i november 2026).
const ROT_RULES={year:2026,rate:.30,capPerPerson:50000,vatRate:.25};
const PAYMENT_METHODS=[['bankgiro','Bankgiro / bankinbetalning',true],['swish','Swish',true],['kort','Kort',true],['kontant','Kontant',false]];

// Kontrollpunkter per jobb. Strukturen följer Elsäkerhetsverkets mall för egenkontrollprogram
// (ELSÄK-FS 2017:3, 3 kap. 8–11 §§). Provningspunkterna är de exempel Elsäkerhetsverket anger
// och motsvarar verifieringen i SS 436 40 00 (del 6). "Praxis" markerar god branschsed snarare än föreskriftskrav.
const EK_SECTIONS=[
  {id:'fore',title:'Före arbetet',ref:'ELSÄK-FS 2017:3, 3 kap. 8–10 §§',items:[
    {id:'kannedom',label:'Anläggningskännedom',help:'Befintlig anläggning, matning, skyddsåtgärd och jordningssystem är klarlagda.'},
    {id:'krav',label:'Kravbestämning',help:'Vilka krav och standarder som gäller är bestämt. Görs om om förutsättningarna ändras.'},
    {id:'bemanning',label:'Rätt person gör jobbet',help:'Utföraren har auktorisation eller omfattas av egenkontrollprogrammet, och har rätt kompetens.'},
    {id:'omfattning',label:'Kontrollens omfattning bestämd',help:'Vilka kontroller och mätningar som ska göras är bestämt innan arbetet börjar.'},
    {id:'sakerhet',label:'Säkert arbete',help:'Frånkopplat, låst och spänningslöshet kontrollerad före arbete.',ref:'Praxis, SS-EN 50110-1'}
  ]},
  {id:'kontroll',title:'Kontroll före idrifttagning',ref:'ELSÄK-FS 2017:3, 3 kap. 10–11 §§ · SS 436 40 00 del 6',items:[
    {id:'okular',label:'Okulär kontroll',help:'Utförande, kapslingar och skydd mot direkt beröring. Inga åtkomliga spänningsförande delar.'},
    {id:'kontinuitet',label:'Kontinuitet i skyddsledare',help:'Skyddsledare och potentialutjämning.',unit:'Ω'},
    {id:'isolation',label:'Isolationsresistans',help:'Mätt mellan ledare och mot jord.',unit:'MΩ'},
    {id:'polaritet',label:'Polaritet och fasföljd',help:'Rätt anslutning av fas, neutral och skyddsledare.'},
    {id:'frankoppling',label:'Automatisk frånkoppling',help:'Felslingans impedans eller kortslutningsström mot skyddet.',unit:'Ω'},
    {id:'jfb',label:'Jordfelsbrytare',help:'Funktion och utlösningstid.',unit:'ms'},
    {id:'funktion',label:'Funktionsprov',help:'Uttag, brytare och apparater fungerar som avsett.'}
  ]},
  {id:'dok',title:'Dokumentation och överlämning',ref:'ELSÄK-FS 2022:1, 3 kap. 6 § · ELSÄK-FS 2017:3, 3 kap. 11 §',items:[
    {id:'markning',label:'Märkning',help:'Central och gruppförteckning är märkta så att delarna kan identifieras.'},
    {id:'brister',label:'Fel och brister hanterade',help:'Avvikelser är åtgärdade, eller dokumenterade med vem som åtgärdar.'},
    {id:'innehavare',label:'Innehavaren informerad',help:'Dokumentation lämnad och brister utanför uppdraget påtalade.',ref:'Praxis'}
  ]}
];
const EK_ITEMS=EK_SECTIONS.flatMap(s=>s.items);

function complianceDefaults(){return {
  company:{name:'Kragsta Elektriska',orgNr:'',vatNr:'',fTax:true,address:'',city:'',bankgiro:'',email:'',phone:'',nextInvoiceNo:42,paymentDays:30,interest:'Dröjsmålsränta enligt räntelagen'},
  invoiceNo:null,issuedDate:null,
  rotDetails:null,rotCase:null,payment:null,
  ek:{answers:{},signedBy:'',signedAt:null},
  ekp:{registered:false,compliancePerson:'',authorisation:'',workTypes:'Elinstallationer i bostäder och lokaler',lastReview:'2025-12-10'}
};}

// ---------- Beräkningar ----------
const isReverseCharge=()=>{const c=customer();return c.type==='company'&&Boolean(c.reverseCharge);};
const rotAllowed=()=>customer().type==='private';
const labor=()=>hours()*state.hourRate;
const vatAmount=()=>isReverseCharge()?0:net()*ROT_RULES.vatRate;
// Avdraget räknas på arbetskostnaden inklusive moms, fördelat på köparna och begränsat av varje köpares kvarvarande utrymme.
function rotBreakdown(){
  if(!state.rot||!state.rotDetails||isReverseCharge())return {total:0,buyers:[]};
  const base=labor()*(1+ROT_RULES.vatRate)*ROT_RULES.rate;
  const buyers=state.rotDetails.buyers.map(b=>{const wanted=base*b.share/100;const room=Math.max(0,ROT_RULES.capPerPerson-(Number(b.used)||0));return {...b,amount:Math.round(Math.min(wanted,room)*100)/100,capped:wanted>room};});
  return {total:buyers.reduce((a,b)=>a+b.amount,0),buyers};
}
const maskPnr=p=>p?`${p.slice(0,8)}-****`:'';
function validPnr(p){
  const m=/^(\d{8})-?(\d{4})$/.exec(String(p).trim());if(!m)return false;
  const digits=(m[1].slice(2)+m[2]).split('').map(Number);
  const sum=digits.reduce((a,d,i)=>{let v=i%2===0?d*2:d;return a+(v>9?v-9:v);},0);
  return sum%10===0;
}
const validVatNr=v=>/^SE\d{10}01$/.test(String(v).replace(/\s/g,'').toUpperCase());
const isoDate=d=>d.toISOString().slice(0,10);
const addDays=(iso,n)=>{const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+n);return isoDate(d);};
const rotDeadline=payDate=>`${Number(payDate.slice(0,4))+1}-01-31`;
function companyMissing(){const c=state.company;return [['orgNr','organisationsnummer'],['vatNr','momsregistreringsnummer'],['address','företagsadress'],['bankgiro','betalningsuppgifter']].filter(([k])=>!c[k]).map(([,l])=>l);}

// ---------- Egenkontroll: status ----------
function ekProgress(){
  const a=state.ek.answers;const answered=EK_ITEMS.filter(i=>a[i.id]?.status).length;
  const deviations=EK_ITEMS.filter(i=>a[i.id]?.status==='avvikelse');
  return {answered,total:EK_ITEMS.length,deviations,complete:answered===EK_ITEMS.length&&Boolean(state.ek.signedAt)};
}
const ekStatusLabel=s=>({ok:'Utfört',na:'Ej aktuellt',avvikelse:'Avvikelse'})[s]||'Ej gjort';
function ekpReviewDue(){const next=addDays(state.ekp.lastReview,365);return {next,overdue:next<'2026-11-03'};}

// ---------- Skärmar ----------
function jobComplianceSection(){
  const p=ekProgress();
  return `<div class="section-heading"><h3>Egenkontroll</h3><span class="customer-count">${p.answered} av ${p.total}</span></div><button class="attention-row" data-screen="egenkontroll"><span class="attention-symbol${p.deviations.length?' late':''}">${icon(p.complete?'check':'shield')}</span><span class="row-copy"><b>${p.complete?'Signerad och klar':p.answered?'Påbörjad checklista':'Starta checklistan'}</b><small>${p.deviations.length?`${p.deviations.length} avvikelse${p.deviations.length>1?'r':''} att följa upp`:'Kravbestämning, kontroll och dokumentation'}</small></span>${icon('chevron','chevron')}</button><div class="ek-progress" role="progressbar" aria-label="Egenkontroll" aria-valuemin="0" aria-valuemax="${p.total}" aria-valuenow="${p.answered}"><span style="width:${Math.round(p.answered/p.total*100)}%"></span></div>`;
}
function egenkontroll(){
  const p=ekProgress(),a=state.ek.answers;
  return `${backbar('job','Egenkontroll')}${heading('Egenkontroll',`${esc(state.job.title)} · ${esc(customer().name)}`)}<div class="ek-summary"><div><small>Avklarat</small><b>${p.answered} av ${p.total}</b></div><div><small>Avvikelser</small><b>${p.deviations.length}</b></div><div><small>Signerad</small><b>${state.ek.signedAt?'Ja':'Nej'}</b></div></div>${EK_SECTIONS.map(s=>`<section class="track-section ek-section"><header><h3>${esc(s.title)}</h3></header><p class="ek-ref">${esc(s.ref)}</p>${s.items.map(i=>{const r=a[i.id]||{};return `<button class="ek-row" data-ek-item="${i.id}"><span class="ek-check ${r.status||''}" aria-hidden="true">${r.status==='ok'?icon('check'):r.status==='avvikelse'?icon('warning'):r.status==='na'?'–':''}</span><span class="row-copy"><b>${esc(i.label)}</b><small>${r.value?`${esc(r.value)} ${esc(i.unit||'')} · `:''}${r.note?esc(r.note):esc(i.help)}</small></span>${status(ekStatusLabel(r.status),r.status==='avvikelse'?'warning':r.status?'planned':'draft')}</button>`;}).join('')}</section>`).join('')}<section class="track-section"><header><h3>Signering</h3></header>${state.ek.signedAt?`<p class="tiny-note">Signerad av ${esc(state.ek.signedBy)} ${esc(state.ek.signedAt)}. Ändras en punkt tas signaturen bort.</p>`:`<p class="tiny-note">Signera när alla punkter är besvarade. Checklistan sparas med jobbet och arkiveras med fakturaunderlaget.</p>`}<button class="btn ${p.answered===p.total&&!state.ek.signedAt?'btn-primary':'btn-secondary'} block" data-action="ek-sign" ${p.answered<p.total||state.ek.signedAt?'disabled':''}>${icon('edit')}${state.ek.signedAt?'Signerad':'Signera egenkontrollen'}</button></section><button class="text-button" data-screen="ekp">${icon('shield')}Företagets egenkontrollprogram</button><p class="tiny-note">Checklistan bygger på Elsäkerhetsverkets mall och exempel. Den ersätter inte företagets eget dokumenterade program och är inte juridisk rådgivning.</p>`;
}
function ekpScreen(){
  const e=state.ekp,due=ekpReviewDue();
  const row=(ok,title,sub,action)=>`<button class="attention-row" data-action="${action}"><span class="attention-symbol${ok?'':' late'}">${icon(ok?'check':'warning')}</span><span class="row-copy"><b>${title}</b><small>${sub}</small></span>${icon('chevron','chevron')}</button>`;
  return `${backbar('egenkontroll','Företaget')}${heading('Egenkontroll&shy;program','Det dokumenterade programmet enligt 24 § elsäkerhetslagen och ELSÄK-FS 2017:3.')}<div class="section-heading"><h3>Verksamheten</h3></div>${row(e.registered,'Registrerad hos Elsäkerhetsverket',e.registered?'Visas på Kollaelföretaget.se':'Krävs innan arbete på annans anläggning','ekp-edit')}${row(Boolean(e.compliancePerson),'Elinstallatör för regelefterlevnad',e.compliancePerson?`${esc(e.compliancePerson)}${e.authorisation?' · '+esc(e.authorisation):''}`:'Ange vem som är utsedd (23 § elsäkerhetslagen)','ekp-edit')}${row(Boolean(e.workTypes),'Typer av elinstallationsarbete',esc(e.workTypes||'Beskriv vad företaget utför (4 §)'),'ekp-edit')}<div class="section-heading"><h3>Rutiner</h3></div><button class="attention-row" data-screen="egenkontroll"><span class="attention-symbol">${icon('jobs')}</span><span class="row-copy"><b>Checklista per jobb</b><small>Kravbestämning, bemanning och kontroll (8–11 §§)</small></span>${icon('chevron','chevron')}</button><div class="section-heading"><h3>Uppföljning</h3></div>${row(!due.overdue,'Årlig översyn',`Senast ${esc(e.lastReview)} · nästa senast ${esc(due.next)}`,'ekp-review')}<p class="tiny-note">Programmet ska ses över minst en gång per år och när verksamheten ändras (3 kap. 12–13 §§). Mall: Elsäkerhetsverkets "Mall för dokumentation av egenkontrollprogram".</p>`;
}
function companyScreen(){
  const c=state.company,missing=companyMissing();
  return `${backbar('home','Inställningar')}${heading('Företagsuppgifter','Visas på varje faktura.')}${missing.length?`<p class="validation">Saknas för att kunna utfärda fakturor: ${missing.join(', ')}.</p>`:''}<form class="form" data-form="company"><label>Företagsnamn<input name="name" required value="${esc(c.name)}"></label><label>Organisationsnummer / personnummer<input name="orgNr" required value="${esc(c.orgNr)}" placeholder="556677-8899"></label><label>Momsregistreringsnummer<input name="vatNr" required value="${esc(c.vatNr)}" placeholder="SE556677889901"></label><label class="check-label"><input type="checkbox" name="fTax" ${c.fTax?'checked':''}><span>Godkänd för F-skatt</span></label><label>Företagsadress<input name="address" required value="${esc(c.address)}" placeholder="Gata och nummer"></label><label>Postnummer och ort<input name="city" required value="${esc(c.city)}"></label><label>Bankgiro<input name="bankgiro" required value="${esc(c.bankgiro)}" placeholder="123-4567"></label><div class="form-split"><label>Nästa fakturanummer<input name="nextInvoiceNo" type="number" min="1" required value="${c.nextInvoiceNo}"></label><label>Betalningsvillkor, dagar<input name="paymentDays" type="number" min="0" max="90" required value="${c.paymentDays}"></label></div><p class="validation" hidden></p><button class="btn btn-primary block" type="submit">Spara ${icon('check')}</button><p class="form-hint">Fakturanummer tilldelas i obruten följd när en faktura utfärdas. En utfärdad faktura ändras inte, den krediteras.</p></form>`;
}
function rotCaseScreen(){
  const r=rotBreakdown(),pay=state.payment,ready=Boolean(pay&&pay.electronic);
  const d=state.rotDetails||{};
  return `${backbar('invoices','ROT-ärende')}${heading('ROT-ärende',`Faktura ${esc(state.invoiceNo||'')} · ${esc(customer().name)}`)}${status(state.rotCase?.requested?'Begäran markerad som skickad':ready?'Redo att begära':pay?'Kan inte begäras':'Väntar på kundens betalning',state.rotCase?.requested?'planned':ready?'lemon':'warning')}<div class="invoice-table" style="margin-top:18px">${[
    ['Typ av arbete','El (rotarbete)'],
    ['Bostad',d.housing==='brf'?`Bostadsrätt · BRF ${esc(d.brfOrgNr)} · lgh ${esc(d.apartment)}`:`Fastighet ${esc(d.property||'')}`],
    ...r.buyers.map((b,i)=>[`Köpare ${i+1}`,`${esc(b.name)} · ${esc(maskPnr(b.pnr))} · ${money(b.amount,2)} kr`]),
    ['Arbetade timmar',duration(hours())],
    ['Pris för arbete inkl. moms',`${money(labor()*1.25,2)} kr`],
    ['Material inkl. moms',`${money(materialsTotal()*1.25,2)} kr`],
    ['Övrigt inkl. moms (resa)',`${money(state.travel*1.25,2)} kr`],
    ['Betalt av kunden',pay?`${money(total(),2)} kr · ${esc(pay.date)}`:'–'],
    ['Begärt belopp',`${money(r.total,2)} kr`],
    ['Sista dag att begära',pay?rotDeadline(pay.date):'31 januari året efter betalningen']
  ].map(([k,v])=>`<div class="track-row"><div><b>${k}</b></div><span>${v}</span></div>`).join('')}</div>${pay&&!pay.electronic?'<p class="validation">Kontant betalning ger inte rätt till ROT. Kunden behöver betala hela beloppet själv, eller betala med en elektronisk metod.</p>':''}${ready&&!state.rotCase?.requested?`<form class="form" data-form="rot-request"><label class="check-label"><input type="checkbox" name="subcontractors"><span>Underentreprenör eller inhyrd personal har använts i arbetet</span></label><p class="form-hint">Från 1 januari 2027 ska begäran ange detta (prop. 2025/26:282).</p><label class="check-label"><input type="checkbox" required><span>Arbetet är slutfört och kunden har betalat elektroniskt.</span></label><button class="btn btn-primary block" type="submit">Markera begäran som skickad ${icon('send')}</button></form><p class="tiny-note">Demo: i den färdiga appen exporteras uppgifterna som fil enligt Skatteverkets schema och laddas upp i e-tjänsten Rot och rut.</p>`:''}${state.rotCase?.requested?`<p class="tiny-note">Markerad ${esc(state.rotCase.requested)}${state.rotCase.subcontractors?' · underentreprenör/inhyrd personal angiven':''}. Följ upp utbetalningen från Skatteverket. Om Skatteverket inte betalar ut hela beloppet kan resten krävas av kunden.</p>`:''}`;
}

// ---------- Ark (sheets) ----------
function ekItemSheet(id){
  const i=EK_ITEMS.find(x=>x.id===id),r=state.ek.answers[id]||{};
  showSheet(i.label,`<p>${esc(i.help)}${i.ref?`<br><small>${esc(i.ref)}</small>`:''}</p><form class="form" data-form="ek-item" data-item="${i.id}"><fieldset class="ek-choice"><legend class="sr-only">Resultat</legend>${[['ok','Utfört, OK'],['na','Ej aktuellt'],['avvikelse','Avvikelse']].map(([v,l])=>`<label class="check-label"><input type="radio" name="status" value="${v}" required ${r.status===v?'checked':''}><span>${l}</span></label>`).join('')}</fieldset>${i.unit?`<label>Mätvärde (${esc(i.unit)})<input name="value" inputmode="decimal" maxlength="20" value="${esc(r.value||'')}"></label>`:''}<label>Anteckning <span>(krävs vid avvikelse)</span><textarea name="note" maxlength="300">${esc(r.note||'')}</textarea></label><p class="validation" hidden></p><button class="btn btn-primary block" type="submit">Spara ${icon('check')}</button></form>`);
}
function rotSheet(){
  if(!rotAllowed()){showSheet('ROT-avdrag',`<p>ROT-avdrag gäller bara privatpersoner. ${esc(customer().name)} är registrerad som företag.</p><button class="btn btn-primary block" data-action="close-sheet">OK</button>`);return;}
  const d=state.rotDetails||{housing:'house',buyers:[{name:customer().name,pnr:'',share:100,used:0}]};
  const b=d.buyers;const buyer=(n)=>`<fieldset class="ek-choice"><legend>Köpare ${n+1}${n?' <span>(valfritt)</span>':''}</legend><label>Namn<input name="name${n}" ${n?'':'required'} maxlength="80" value="${esc(b[n]?.name||'')}"></label><label>Personnummer<input name="pnr${n}" ${n?'':'required'} inputmode="numeric" placeholder="ÅÅÅÅMMDD-XXXX" maxlength="13" value="${esc(b[n]?.pnr||'')}"></label><div class="form-split"><label>Andel %<input name="share${n}" type="number" min="0" max="100" value="${b[n]?.share??(n?0:100)}"></label><label>Redan använt ${ROT_RULES.year}, kr<input name="used${n}" type="number" min="0" max="${ROT_RULES.capPerPerson}" value="${b[n]?.used||0}"></label></div></fieldset>`;
  showSheet('ROT-avdrag',`<p>${ROT_RULES.rate*100} % av arbetskostnaden inklusive moms, högst ${money(ROT_RULES.capPerPerson)} kr per person och år (${ROT_RULES.year}). Material och resor ingår inte.</p><form class="form" data-form="rot"><label>Typ av bostad<select name="housing"><option value="house" ${d.housing!=='brf'?'selected':''}>Småhus / ägarlägenhet</option><option value="brf" ${d.housing==='brf'?'selected':''}>Bostadsrätt</option></select></label><label>Fastighetsbeteckning <span>(småhus)</span><input name="property" maxlength="80" placeholder="Mölndal Eken 1:23" value="${esc(d.property||'')}"></label><div class="form-split"><label>BRF:ens org.nr<input name="brfOrgNr" maxlength="11" value="${esc(d.brfOrgNr||'')}"></label><label>Lägenhetsnr<input name="apartment" maxlength="10" value="${esc(d.apartment||'')}"></label></div>${buyer(0)}${buyer(1)}<label class="check-label"><input type="checkbox" required><span>Kunden äger och använder bostaden, och arbetet är rotarbete.</span></label><p class="validation" hidden></p><p class="tiny-note">Personnummer behövs för fakturan och begäran till Skatteverket. Det visas maskerat i appen och sparas lika länge som bokföringen (7 år). Använd testnummer i demon, till exempel 19121212-1212.</p><button type="submit" class="btn btn-primary block">Visa preliminärt avdrag</button>${state.rot?'<button class="text-button" type="button" data-action="remove-rot">Ta bort ROT-avdrag</button>':''}</form>`);
}
function paymentSheet(){
  showSheet('Registrera betalning',`<p>${esc(customer().name)} · ${money(total(),2)} kr</p><form class="form" data-form="payment"><label>Betaldatum<input type="date" name="date" required value="2026-11-20"></label><label>Betalsätt<select name="method">${PAYMENT_METHODS.map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></label>${state.rot?'<p class="form-hint">ROT kräver elektronisk betalning. Kontant betalning ger inte rätt till avdrag.</p>':''}<button class="btn btn-primary block" type="submit">Spara betalning ${icon('check')}</button></form>`);
}

// ---------- Fakturatexter ----------
function invoiceLegalLines(){
  const c=state.company,cu=customer(),r=rotBreakdown();
  const lines=[`${esc(c.name)} · Org.nr ${esc(c.orgNr||'kompletteras')} · Momsreg.nr ${esc(c.vatNr||'kompletteras')}`,c.fTax?'Godkänd för F-skatt':'',`${esc(c.address||'Adress kompletteras')} ${esc(c.city)} · Bankgiro ${esc(c.bankgiro||'kompletteras')}`,`Betalningsvillkor ${c.paymentDays} dagar · ${esc(c.interest)}`];
  if(isReverseCharge())lines.push(`<b>Omvänd betalningsskyldighet.</b> Köparens momsreg.nr ${esc(cu.vatNr||'saknas')}`);
  if(r.total){const d=state.rotDetails;lines.push(`ROT-avdrag, typ av arbete: El. ${d.housing==='brf'?`BRF org.nr ${esc(d.brfOrgNr)}, lgh ${esc(d.apartment)}`:`Fastighet ${esc(d.property)}`}. ${r.buyers.map(b=>`${esc(b.name)} ${esc(b.pnr)}: ${money(b.amount,2)} kr`).join('; ')}. Om Skatteverket inte medger avdraget betalar kunden mellanskillnaden.`);}
  return lines.filter(Boolean).map(l=>`<p class="doc-legal">${l}</p>`).join('');
}

// ---------- Åtgärder och formulär ----------
const complianceActions={
  rot(){rotSheet();},
  'ek-sign'(){showSheet('Signera egenkontroll',`<form class="form" data-form="ek-sign"><label>Namn<input name="by" required value="Jimmy" maxlength="80"></label><label class="check-label"><input type="checkbox" required><span>Kontrollen är utförd enligt företagets egenkontrollprogram.</span></label><button class="btn btn-primary block" type="submit">Signera ${icon('check')}</button></form>`);},
  'ekp-edit'(){const e=state.ekp;showSheet('Egenkontrollprogram',`<form class="form" data-form="ekp"><label class="check-label"><input type="checkbox" name="registered" ${e.registered?'checked':''}><span>Företaget är registrerat hos Elsäkerhetsverket</span></label><label>Elinstallatör för regelefterlevnad<input name="compliancePerson" maxlength="80" value="${esc(e.compliancePerson)}"></label><label>Auktorisation <span>(t.ex. AB, B eller A)</span><input name="authorisation" maxlength="40" value="${esc(e.authorisation)}"></label><label>Typer av elinstallationsarbete<textarea name="workTypes" maxlength="300">${esc(e.workTypes)}</textarea></label><button class="btn btn-primary block" type="submit">Spara ${icon('check')}</button></form>`);},
  'ekp-review'(){showSheet('Årlig översyn',`<p>Gå igenom att rutinerna fungerar, att kompetensen räcker och att registreringen hos Elsäkerhetsverket är aktuell. Uppdatera programmet om något har ändrats.</p><form class="form" data-form="ekp-review"><label>Datum för översyn<input type="date" name="date" required value="2026-11-03"></label><button class="btn btn-primary block" type="submit">Registrera översyn ${icon('check')}</button></form>`);},
  'mark-paid'(){paymentSheet();},
  'open-rot-case'(){navigate('rot-case');},
  company(){navigate('company');}
};
// Returnerar true om formuläret hanterades här.
function handleComplianceForm(f,d){
  const fail=msg=>{const err=f.querySelector('.validation');err.textContent=msg;err.hidden=false;return true;};
  switch(f.dataset.form){
    case 'rot':{
      const buyers=[0,1].map(n=>({name:(d['name'+n]||'').trim(),pnr:(d['pnr'+n]||'').trim(),share:Number(d['share'+n])||0,used:Number(d['used'+n])||0})).filter(b=>b.name||b.pnr);
      if(d.housing==='brf'&&(!d.brfOrgNr||!d.apartment))return fail('Ange BRF:ens organisationsnummer och lägenhetsnummer.');
      if(d.housing!=='brf'&&!d.property)return fail('Ange fastighetsbeteckning.');
      if(buyers.some(b=>!b.name||!validPnr(b.pnr)))return fail('Kontrollera namn och personnummer (ÅÅÅÅMMDD-XXXX) för varje köpare.');
      if(buyers.reduce((a,b)=>a+b.share,0)!==100)return fail('Andelarna måste bli 100 % tillsammans.');
      state.rot=true;state.rotDetails={housing:d.housing,property:d.property,brfOrgNr:d.brfOrgNr,apartment:d.apartment,buyers:buyers.map(b=>({...b,pnr:b.pnr.replace(/^(\d{8})(\d{4})$/,'$1-$2')}))};
      const r=rotBreakdown();renderLive();toast(r.buyers.some(b=>b.capped)?'Avdraget är begränsat av taket på 50 000 kr.':'Preliminärt ROT-avdrag visas.');return true;}
    case 'ek-item':{
      if(d.status==='avvikelse'&&!d.note?.trim())return fail('Beskriv avvikelsen och vem som åtgärdar den.');
      state.ek.answers[f.dataset.item]={status:d.status,value:d.value||'',note:(d.note||'').trim()};state.ek.signedAt=null;state.ek.signedBy='';closeSheet();renderLive();return true;}
    case 'ek-sign':{state.ek.signedBy=d.by;state.ek.signedAt='2026-11-03';closeSheet();renderLive();toast('Egenkontrollen är signerad.');return true;}
    case 'ekp':{Object.assign(state.ekp,{registered:Boolean(d.registered),compliancePerson:d.compliancePerson,authorisation:d.authorisation,workTypes:d.workTypes});closeSheet();renderLive();return true;}
    case 'ekp-review':{state.ekp.lastReview=d.date;closeSheet();renderLive();toast('Översynen är registrerad.');return true;}
    case 'company':{
      if(!validVatNr(d.vatNr))return fail('Momsregistreringsnummer ska ha formatet SE + 10 siffror + 01.');
      Object.assign(state.company,{...d,vatNr:d.vatNr.replace(/\s/g,'').toUpperCase(),fTax:Boolean(d.fTax),nextInvoiceNo:Number(d.nextInvoiceNo),paymentDays:Number(d.paymentDays)});renderLive();toast('Företagsuppgifterna är sparade.');return true;}
    case 'payment':{
      const m=PAYMENT_METHODS.find(p=>p[0]===d.method);state.payment={date:d.date,method:d.method,electronic:m[2]};state.paid=true;closeSheet();
      if(state.rot){navigate('rot-case');toast(m[2]?'Betald. ROT-ärendet är redo att begäras.':'Kontant betalning ger inte rätt till ROT.');}else{renderLive();toast('Markerad som betald i demon.');}
      return true;}
    case 'rot-request':{state.rotCase={requested:'2026-11-21',subcontractors:Boolean(d.subcontractors)};renderLive();toast('Begäran markerad som skickad i demon.');return true;}
  }
  return false;
}

function homeComplianceRows(){
  const p=ekProgress(),due=ekpReviewDue(),rows=[];
  if(!p.complete)rows.push(`<button class="attention-row" data-screen="egenkontroll"><span class="attention-symbol">${icon('shield')}</span><span class="row-copy"><b>Egenkontroll ej signerad</b><small>${esc(state.job.title)} · ${p.answered} av ${p.total} punkter</small></span>${icon('chevron','chevron')}</button>`);
  if(due.overdue)rows.push(`<button class="attention-row" data-screen="ekp"><span class="attention-symbol late">${icon('warning')}</span><span class="row-copy"><b>Årlig översyn av egenkontrollprogrammet</b><small>Skulle ha gjorts senast ${esc(due.next)}</small></span>${icon('chevron','chevron')}</button>`);
  if(state.rot&&state.payment?.electronic&&!state.rotCase?.requested)rows.push(`<button class="attention-row" data-action="open-rot-case"><span class="attention-symbol">${icon('branch')}</span><span class="row-copy"><b>Begär ROT-utbetalning</b><small>Senast ${rotDeadline(state.payment.date)}</small></span>${icon('chevron','chevron')}</button>`);
  return {count:rows.length,html:rows.join('')};
}
function invoiceWarnings(){
  const w=[],p=ekProgress(),missing=companyMissing();
  if(!p.complete)w.push(`<button class="text-button" data-screen="egenkontroll">${icon('shield')}Egenkontroll ej signerad (${p.answered} av ${p.total})</button>`);
  if(missing.length)w.push(`<button class="text-button" data-action="company">${icon('warning')}Företagsuppgifter saknas: ${missing.join(', ')}</button>`);
  if(isReverseCharge()&&!customer().vatNr)w.push(`<p class="validation">Kundens momsregistreringsnummer saknas.</p>`);
  return w.length?`<div class="invoice-warnings">${w.join('')}</div>`:'';
}
