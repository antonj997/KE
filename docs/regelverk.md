# Regelverk som appen tar hänsyn till

Sammanställt 15 december 2026. Det här är en arbetsanteckning för att bygga appen, **inte juridisk rådgivning**. Belopp och regler ändras: kontrollera mot källorna innan något används på riktigt, och fråga en redovisningskonsult vid tveksamhet.

## 1. Faktura och moms

**Krav på en fullständig faktura** (mervärdesskattelagen 2023:200, 17 kap.). Fakturan ska innehålla:

- datum när fakturan utfärdas
- ett löpnummer i en eller flera obrutna serier
- säljarens momsregistreringsnummer
- köparens momsregistreringsnummer, när köparen är skattskyldig (omvänd betalningsskyldighet)
- säljarens och köparens namn och adress
- vad som har sålts: mängd och art för varor, omfattning och art för tjänster
- datum då tjänsten utfördes eller slutfördes, om det skiljer sig från fakturadatum
- beskattningsunderlag per momssats, á-pris exklusive moms och eventuell rabatt
- momssats och momsbelopp

En förenklad faktura är tillåten upp till 4 000 kr inklusive moms, och för ändringsfakturor (kreditfakturor). En kreditfaktura ska hänvisa entydigt till den ursprungliga fakturan.

**Tidsfrist för byggtjänster.** Fakturan ska utfärdas senast vid utgången av andra månaden efter den månad då tjänsten tillhandahölls.

Källa: [Skatteverket – Momslagens regler om fakturering](https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/momslagensregleromfakturering)

**Omvänd byggmoms.** När köparen är ett företag som inte bara tillfälligt säljer byggtjänster (eller staten eller en kommun) ska säljaren fakturera utan moms. Fakturan ska ha köparens momsregistreringsnummer och texten "Omvänd betalningsskyldighet". Mot privatpersoner tas vanlig moms (25 %). Elinstallation ingår i Skatteverkets förteckning över byggtjänster.

Källa: [Skatteverket – Omvänd betalningsskyldighet inom byggsektorn](https://www.skatteverket.se/foretag/moms/sarskildamomsregler/byggverksamhet/omvandbetalningsskyldighetinombyggsektorn)

**I appen:** Företagsuppgifter (org.nr, momsreg.nr, F-skatt, adress, bankgiro) under Inställningar. Fakturanummer tilldelas i obruten följd när fakturan utfärdas. Kunder kan markeras som byggföretag, och då sätts momsen till 0 och texten om omvänd betalningsskyldighet läggs till.

## 2. Bokföring och arkivering

Räkenskapsinformation, till exempel fakturor, ska sparas i 7 år (bokföringslagen 1999:1078, 7 kap.). Sedan 1 juli 2024 får pappersoriginal förstöras när de har överförts till digital form, enligt SFS 2024:342.

Källor: [Bokföringslag (1999:1078)](https://data.riksdagen.se/dokument/sfs-1999-1078.html), [SFS 2024:342](https://svenskforfattningssamling.se/sites/default/files/sfs/2024-05/SFS2024-342.pdf)

## 3. ROT-avdrag

| | 2026 |
|---|---|
| Avdrag | 30 % av arbetskostnaden inklusive moms |
| Tak | 50 000 kr per person och år (ROT + RUT högst 75 000 kr) |
| Ger inte avdrag | Material, resor, maskiner, administration |

Den tillfälliga höjningen till 50 % gällde 12 maj–31 december 2025. Enligt branschkällor är nivån oförändrad 2027.

**Fakturan ska visa:**
- totalbelopp och ROT-avdrag, inklusive moms
- arbete, material och övrigt var för sig
- typ av arbete
- att företaget har F-skatt
- köparens namn och personnummer
- fastighetsbeteckning, eller BRF:ens organisationsnummer och lägenhetsnummer

**Villkor:**
- Kunden måste betala elektroniskt. Kontant betalning ger inte rätt till avdrag.
- Företaget måste ha F-skatt när avtalet ingås eller när kunden betalar.
- Begäran om utbetalning görs efter att arbetet är slutfört och betalt. Den ska ha kommit in till Skatteverket senast 31 januari året efter betalningsåret.
- Från 1 januari 2027 ska begäran också ange om underentreprenörer eller inhyrd personal har använts (prop. 2025/26:282, filformat version 1.1).

**Så gör andra program:** Bokio, Fortnox och liknande skapar ett ROT-ärende med fakturan. Ärendet blir "redo" när kunden har betalat, och programmet exporterar sedan en fil enligt Skatteverkets XML-schema (Begaran.xsd) som laddas upp i e-tjänsten Rot och rut.

Källor:
- [Skatteverket – Så fungerar rotavdraget för företag](https://skatteverket.se/foretag/skatterochavdrag/rotochrut/safungerarrotavdraget)
- [Skatteverket – Rot och rut, schemalager XML](https://www.skatteverket.se/foretag/etjansterochblanketter/allaetjanster/schemalagerxml/rotochrutforetag.4.71004e4c133e23bf6db800063583.html)
- [Bokio – Begär utbetalning av rot/rut](https://www.bokio.se/hjalp/fakturera-kunder/rot-och-rut/begar-utbetalning-av-rot-rut-avdrag-fran-skatteverket/)
- [Handelsbanken – Rotavdrag 2026](https://www.handelsbanken.se/sv/ekonomi-i-livet/privatekonomi/boendeekonomi/for-hushall/rotavdrag)

**I appen:** Avdraget beräknas per köpare, för en eller två köpare, med andel och redan utnyttjat belopp, och begränsas av taket. Personnummer kontrolleras med kontrollsiffra och visas maskerat. Ett ROT-ärende visar underlaget, betalsättet och sista dag att begära utbetalning. Filexport till Skatteverket är inte byggd än.

## 4. Personuppgifter (GDPR)

- Personnummer behandlas för ROT, eftersom Skatteverket kräver det. Rättslig grund är rättslig förpliktelse (art. 6.1 c). Övriga kunduppgifter behandlas för att fullgöra avtal (art. 6.1 b).
- Personnummer ska användas bara när det är klart motiverat (lag 2018:218, 3 kap. 10 §). Appen frågar därför efter det först när ROT väljs, och visar det maskerat.
- Uppgifter i räkenskapsinformation sparas i 7 år. Övriga kunduppgifter rensas när de inte längre behövs.
- Den färdiga appen behöver kryptering, inloggning, backup och en kort integritetstext till kunderna.

Källor: [IMY – Dataskydd](https://www.imy.se/en/verksamhet/data-protection/), [verksamt.se – Personuppgifter](https://verksamt.se/en/agreement-invoicing/personal-data)

## 5. Elsäkerhet och egenkontrollprogram

- **Registrering.** Ett företag som utför elinstallationsarbete på annans anläggning ska vara registrerat hos Elsäkerhetsverket innan arbetet börjar. Registreringen syns på Kollaelföretaget.se.
- **Elinstallatör för regelefterlevnad.** Företaget ska ha minst en auktoriserad elinstallatör som är utsedd att se till att reglerna följs (23 § elsäkerhetslagen 2016:732).
- **Egenkontrollprogram.** Företaget ska utföra arbetet enligt ett dokumenterat egenkontrollprogram (24 § elsäkerhetslagen). Programmet ska ses över minst en gång per år (ELSÄK-FS 2017:3, 3 kap. 13 §).

**Elsäkerhetsverkets mall** har följande delar:
1. **Verksamheten.** Typer av arbete (4 §), kompetenskrav (5 §), elinstallatör för regelefterlevnad (6 §) och organisation (7 §).
2. **Rutiner för varje arbete:**
   - Anläggningskännedom och kravbestämning (8 §). Kravbestämningen görs om om förutsättningarna ändras.
   - Bemanning (9 §). Den som utför arbetet ska vara auktoriserad eller omfattas av programmet, och ha rätt kompetens.
   - Kontroll av utfört arbete (10–11 §§). Kontrollens omfattning bestäms före arbetet. Kontrollen görs innan anläggningen tas i drift. Fel och brister hanteras och följs upp.
3. **Fortlöpande arbete** (12–13 §§). Uppföljning, uppdatering vid förändring och årlig översyn.

**Kontrollen.** Elsäkerhetsverket ger exempel på vad kontrollen kan omfatta:
- okulär kontroll av utförande, kapslingar och märkning
- kontinuitet i skyddsledare
- isolationsresistans
- skyddsanordningars funktion
- spänningsfall och fasföljd
- jordfelsbrytare

Detta motsvarar verifieringen i SS 436 40 00 (del 6). Märkning och dokumentation regleras i ELSÄK-FS 2022:1, 3 kap. 6 §. Säkert arbete (frånkoppling och spänningsprov) är god praxis enligt SS-EN 50110-1.

**Branschens mallar.** Elsäkerhetsverkets mall är den officiella utgångspunkten. Vattenfalls publika program (VS-SP-00117) är ett exempel från ett större företag, med en checklista för kontroll av utfört arbete och ett register över personal och behörigheter. Byggprogram som Bygglet har egenkontroller per jobb som checklistor. Installatörsföretagen erbjuder stöd för medlemmar; det har inte kontrollerats här.

Källor:
- [Elsäkerhetsverket – Mall för dokumentation av egenkontrollprogram (PDF)](https://www.elsakerhetsverket.se/globalassets/pdf/anlaggning/egenkontrollprogram/mall-for-dokumentation-av-egenkontrollprogram.pdf)
- [Elsäkerhetsverket – Beskriv hur ni kontrollerar det arbete ni utfört](https://www.elsakerhetsverket.se/Ta-fram-egenkontrollprogram/del-2-rutiner-och-kontroller/beskriv-hur-ni-kontrollerar-det-arbete-ni-utfort/)
- [Elsäkerhetsverket – Handbok för elinstallationsföretag](https://elsakerhetsverket.se/download/18.61e3166919c985b82d68a3c/1772713846645/Handbok%20f%C3%B6r%20elinstallationsf%C3%B6retag.pdf)
- [ELSÄK-FS 2017:3, konsoliderad](https://www.elsakerhetsverket.se/globalassets/foreskrifter/elsak-fs-2017-3-konsoliderad.pdf)
- [Vattenfall – Egenkontrollprogram elinstallationsarbete](https://www.vattenfall.se/siteassets/2.-foretag/vara-tjanster/vs-sp-00117-egenkontrollprogram-elinstallationsarbete-1.pdf)

**I appen:**
- Varje jobb har en checklista i tre delar: före arbetet, kontroll före idrifttagning, och dokumentation och överlämning.
- Varje punkt markeras som utfört, ej aktuellt eller avvikelse. Mätpunkterna har fält för mätvärde. En avvikelse kräver en anteckning.
- Checklistan signeras. Ändras en punkt efteråt tas signaturen bort.
- Fakturan varnar, men stoppar inte, om checklistan inte är signerad.
- Sidan "Egenkontrollprogram" visar registrering, elinstallatör för regelefterlevnad, typer av arbete och den årliga översynen.

## 6. Annat att bygga senare

- **Personalliggare i byggbranschen.** Krävs på byggarbetsplatser där den totala kostnaden väntas överstiga 4 prisbasbelopp. [Skatteverket](https://www.skatteverket.se/foretag/arbetsgivare/personalliggare/personalliggarebyggbranschen/entreprenorensskyldigheter.4.5a85666214dbad743ff8692.html)
- **Konsumenttjänstlagen.** Gäller vid arbete åt privatpersoner. Ett ungefärligt pris får normalt överskridas med högst 15 %.
- **Påminnelser och dröjsmålsränta** enligt räntelagen och inkassolagen.
- **Export av ROT-fil** enligt Skatteverkets XML-schema, och **SIE-export** eller koppling till bokföringsprogram.
