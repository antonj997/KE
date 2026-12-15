# Kragsta Elektriska – prototyp

Kundregister, planering, tid och material, egenkontroll och fakturering för en liten elfirma. Körs helt i webbläsaren och sparar data i `localStorage`. Ingen server, inga konton.

- **Appen:** `index.html` (live: https://antonj997.github.io/KE/)
- **Om prototypen:** `demo.html` förklarar funktioner, ROT, egenkontroll, källor, begränsningar och hur man testar.

Öppna `index.html` direkt i en webbläsare, eller kör `node design/serve.cjs` och gå till `http://127.0.0.1:4173`. Vid första start väljer man exempeldata eller tom start. Inställningar har export/import av säkerhetskopia (JSON), ladda exempeldata och radera allt.

Koden: `compliance.js` innehåller regler och beräkningar (ROT, momsnummer, personnummer, egenkontrollpunkter). `app.js` innehåller datamodell, lagring, hash-routing (`#/jobb/12`, `#/fakturor/7/dokument` …) och vyerna.

The app header and app icon use the selected Skylt K/lightning symbol: orange fill, dark green outline, stem serifs, and a clean upper right arm without a serif. It renders at 36px in the app header and 40px in the review header. The full wordmark is retained for invoices. The scalable assets are in `assets/`; they do not depend on installed fonts. `design/build-brand.ps1` records the wordmark construction and copies the selected icon source.

The approved large logo uses tall, tightly spaced slab-serif letters and the arched ELEKTRISKA contour, with the K/lightning integrated into KRAGSTA. The user selected this version over the broad-letter alternative. `assets/kragsta-elektriska-full.svg` includes the supplied telephone number; `assets/kragsta-elektriska.svg` is the matching telephone-free invoice version. Both are transparent scalable SVGs. `design/build-brand.ps1` rebuilds them through `design/build-tight-logo.ps1`. The selected preview is `design/previews/kragsta-full-logo-board.png`.

Start the timer on a job to reveal its inline lemon timer. On other screens, including Idag, a compact 44px running-job status element with pill-shaped corners sits at the top right, alongside the K logo. Its header reserves space above the scrolling content. The counter continues updating as you navigate; tap the row to return to the job or stop to save that work session. The next visit stays compact on the home screen while work is running. The invoice paper places Faktura on the left and the logo at the top right of the same header row.

## Regulatory support (December 2026)

`compliance.js` adds the Swedish rules researched in [`docs/regelverk.md`](docs/regelverk.md), with sources. This is not legal advice.

- **Invoice requirements:** company details (org. no., VAT no., F-tax, address, bankgiro) under the owner avatar on Idag. Invoice numbers are assigned in an unbroken series when an invoice is issued. The preview shows the mandatory VAT Act fields.
- **Reverse-charge construction VAT:** company customers can be marked as construction companies. Their invoices have no VAT, include the buyer's VAT number, and carry the text "Omvänd betalningsskyldighet".
- **ROT 2026:** 30% of labour including VAT, capped at 50,000 kr per person and year. Supports one or two buyers with shares and amounts already used, a property designation or BRF details, and personnummer with a checksum check, masked on screen. After an electronic payment, a ROT case shows the claim details and the 31 January deadline. It also asks the 2027 subcontractor question.
- **Egenkontroll:** each job has a checklist following Elsäkerhetsverket's template (ELSÄK-FS 2017:3, 3 kap. 8–11 §§). It covers before the work, the check before commissioning (with measured values), and documentation. A deviation needs a note, and the checklist is signed. The invoice warns if it is unsigned. The company program page tracks registration, the compliance electrician and the annual review.

## Prototype boundaries

Data lives only in the browser's localStorage on one device. There is no login, encryption, sync, bank, accounting or Skatteverket integration. Email buttons open the user's mail client with prefilled text; the PDF is attached manually. Issued invoices are locked snapshots; credit invoices are not implemented. ROT is calculated by the rules above but does not establish customer eligibility.

## Before building the real app

Keep advanced settings out of everyday screens, but provide dedicated setup and review flows for:

1. Company identity, F-tax information, VAT registration, invoice number series, payment information, terms, credit invoices, and locked issued-invoice records.
2. Private and company customers, separate site and invoice addresses, contact persons, and tax-specific information only when needed.
3. ROT eligibility, property and applicant details, allocation, customer payment, application and payout tracking. Green-technology deductions need their own reviewed rules; do not treat them as ROT.
4. Ordinary VAT and, where applicable, reverse-charge construction VAT with the correct customer/transaction checks.
5. Hour rates, material purchase/sale prices, travel, service vehicle charges, expenses, and invoice attachments.
6. Quotes, repeat site visits, job notes, photos, and relevant electrical-work checks/documentation.
7. Offline capture, sync recovery, backups, secure access, personal-data retention, and accounting export or an accounting-service integration.

These are proposed follow-on requirements, not implemented features or a claim of regulatory completeness.

## Swedish guidance used for this concept

Checked 3 November 2026. The concept separates work, materials, and travel. The optional ROT example uses 30% of labor including VAT; materials and travel are excluded. The flow places a ROT application after the customer's payment.

- [Skatteverket: Momslagens regler om fakturering](https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/fakturering.4.58d555751259e4d66168000403.html)
- [Skatteverket: Så fungerar rotavdraget för företag](https://www.skatteverket.se/foretagorganisationer/skatter/rotrutarbete/vemharratttillrotavdrag.4.2ef18e6a125660db8b080002709.html)

## Verification

The scripts in `design/` (`preview-check.cjs`, `timer-brand-check.cjs`) were written for the earlier screen-gallery concept and no longer match the app's markup.
