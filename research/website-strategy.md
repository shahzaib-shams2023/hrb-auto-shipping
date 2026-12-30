# HRB Global Auto Shipping — Website Strategy

This strategy synthesises the Phase 1 research into a concrete plan for the HRB Global Auto Shipping website. It is original: no reference company's branding, copy, or claims are reused.

---

## 1. Brand Positioning

**Brand:** HRB Global Auto Shipping

**Position:** A professional international automobile shipping and logistics company coordinating vehicle shipments from Japan to global destinations, covering both shipping methods (RO-RO and container) and the Japan-side operational steps that make an export run smoothly.

**What the site must communicate**
- Professional international vehicle shipping and logistics coordination.
- Clear choice between RO-RO and container shipping, with practical guidance.
- A step-by-step export process with defined deliverables at each stage.
- Japan-side support: collection/inland transport, yard receiving, inspection coordination, deregistration, export customs and documentation.
- Destination-oriented coordination: loading ports, destination ports, route selection.
- Customer-focused, transparent communication: what is included, what is indicative, what happens next.
- A straightforward quotation process.

**What the site must NOT claim (no source data exists for HRB)**
- No invented founding year, history, years of experience, headcount, offices, branches, agent offices, or phone/address details.
- No shipping volumes, fleet ownership, vessel capacity, certifications, awards, partnerships, carrier names, or customer testimonials.
- No guaranteed transit times or prices presented as HRB's confirmed rates.

**Placeholder policy**
Where company-specific information is required and not available, the site uses clearly identifiable placeholders (`.example` email domain, `+81 00-0000-0000` style phone, "Address — to be confirmed", labelled notes) and a small visible "pre-launch notice" on contact/about pages explaining what must be replaced. Placeholders are collected in a checklist at the bottom of this document.

---

## 2. Website Architecture

A focused multi-page site. Every page has a distinct purpose and substantive content.

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Overview of services, process, destinations, vehicle types, trust points; drives to quote |
| About Us | `about.html` | Who HRB is (positioning, approach, service scope, operating principles), honest placeholder company block |
| Services | `services.html` | Overview of all service lines + links to detail pages |
| RO-RO Shipping | `services/roro-shipping.html` | How RO-RO works, suitability, what is included, requirements |
| Container Shipping | `services/container-shipping.html` | 20ft/40ft, consolidation, suitability, packing/lashing, requirements |
| Japan-side & Support Services | `services/other-services.html` | Inland transport, yard & photo documentation, inspection, deregistration, export customs, documentation, EV/hybrid handling, destination coordination |
| Shipping Process | `process.html` | The 6-stage workflow with deliverables and what can go wrong; B2B scenarios |
| Destinations & Routes | `destinations.html` | Regions, sample destinations, loading ports, route-planning factors, import guidance disclaimer, region filter |
| Vehicle Categories | `vehicles.html` | Accepted vehicle types and condition considerations (cars, SUVs, vans, trucks, machinery, motorcycles, EV/hybrid, non-running) |
| FAQ | `faq.html` | Categorised, question-driven FAQ (process, methods, documents, vehicles, costs, tracking) |
| Request a Quote | `quote.html` | Structured quotation form with validation, success/error states, integration note |
| Contact | `contact.html` | Contact details (placeholders), short message form, next-steps |

**Navigation (header)**
- Home
- Services (dropdown: RO-RO Shipping · Container Shipping · Japan-side & Support Services · All Services)
- Process
- Destinations
- Vehicles
- FAQ
- About
- Primary CTA button: **Request a quote** (`quote.html`)
- Contact is reachable from the CTA area/footer and the utility strip (plus `contact.html`). On mobile the quote CTA stays visible and the full menu collapses into a drawer.

**Footer columns**
- Brand blurb + placeholder contact (email/phone/address clearly marked).
- Services links.
- Company links (About, Process, Destinations, Vehicles, FAQ, Contact).
- "Start a shipment" (Request a quote, What to prepare).
- Legal/utility: Privacy placeholder, Accessibility statement, Pre-launch notice.

---

## 3. Homepage Sections (order & purpose)

1. **Utility strip** — email placeholder, phone placeholder, "Japan-origin vehicle shipping · Global destinations", language/notice.
2. **Header/navigation** — logo (wordmark), nav with Services dropdown, quote CTA.
3. **Hero** — full-bleed carrier/RoRo port image with overlay. H1: "Japan-origin vehicle shipping, coordinated end to end." Sub: RO-RO and container shipping with Japan-side operational support and clear documentation. CTAs: "Request a quote" (primary) + "See how it works" (secondary). Inline chips: RO-RO · Container · Japan-side support · Destination coordination. Key facts strip: Origin Japan · Methods RO-RO / Container · Support Japan + destination · Response: quote reviewed per route (avoid fake numbers).
4. **Services overview** — 3 large cards (RO-RO, Container, Japan-side & support) each with image, short description, two chips, "Explore service →" and "Get a quote" links.
5. **Process preview (6 stages)** — horizontal/vertical numbered strip: Collection → Yard & inspection → Export formalities → Vessel booking → Loading & documents → Arrival coordination. Link to `process.html`.
6. **RO-RO vs Container decision block** — compact comparison table + "Which fits my vehicle?" interactive selector teaser (link to methods). 
7. **Destination & route preview** — 6 region cards (Asia-Pacific, Africa, Middle East, Europe, Americas/Caribbean, Russia/CIS), selected example destinations, sample loading ports (Osaka, Nagoya, Yokohama — with disclaimer "loading port availability confirmed at quote time"). Link to `destinations.html`.
8. **Vehicle categories** — grid of icon cards (Passenger cars & SUVs, Vans & light commercial, Trucks & heavy vehicles, Machinery & equipment, Motorcycles, EV & hybrid, Non-running vehicles). Link to `vehicles.html`.
9. **Why HRB / how we work** — 4 value pillars grounded in service design (single point of coordination, deliverable at every stage, transparent quoting, documentation focus).
10. **FAQ preview** — 4 accordion items with link to full FAQ.
11. **Quote CTA band** — "Tell us what you're shipping." → `quote.html`.
12. **Footer** — full sitemap, placeholders, pre-launch notice.

AOS applied selectively: hero text, section headers, card grids (staggered), process steps; not on every element. Reduced-motion respected.

---

## 4. Service Pages — Content Requirements

### 4.1 RO-RO Shipping (`services/roro-shipping.html`)
- Definition: Roll-on/Roll-off — vehicle driven on board via ramp and driven off at destination.
- How it works (steps): collection → yard → loading via ramp → stowage on deck → discharge.
- Suitability: drivable/operational vehicles, standard dimensions; typical best choice for standard passenger cars, SUVs, vans.
- What is included: booking coordination, port delivery coordination, loading confirmation, Bill of Lading, document package.
- Carrier acceptance requirements (documented as typical, confirmed per carrier/route): accessible compartments, lashing points, steering/brakes/transmission operative, inflated tyres, fuel ≤ 1/4 tank (EV SOC limits), intact body, clean condition.
- Fuel/charge rule summary (petrol/diesel ≤1/4; gas ≤1/4; HEV ≤1/4 + recommended 50% SOC; BEV max 50% SOC).
- What RO-RO is not good for: non-running vehicles generally require container; oversized/undercarriage issues.
- Comparison teaser vs container + CTA.

### 4.2 Container Shipping (`services/container-shipping.html`)
- Definition: vehicle secured inside an enclosed container (20ft / 40ft / 40HC).
- Options: 20ft single vehicle; 40ft/40HC for larger or multiple vehicles; shared/mixed container consolidation across suppliers.
- How loading works: positioning in yard, wheel chocks/lashing, container packing, sealing, port delivery.
- Suitability: non-running or immobile vehicles, high-value/classic cars, multi-unit shipments, extra protection, destinations without RO-RO service, vehicles with personal-part considerations (no personal items).
- What is included: container supply, packing/lashing coordination, loading photos, B/L and document package.
- Considerations: cost per unit vs RO-RO, flexibility of destination, port/terminal handling.
- CTA.

### 4.3 Japan-side & Support Services (`services/other-services.html`)
Each service gets: description, what it covers, deliverable / what you receive.
- **Collection & inland transport (Japan):** auction houses, dealers, yards, private sellers; licensed transporters; open/enclosed by value; collection confirmation and arrival notice.
- **Yard receiving, storage & photo documentation:** arrival check, standardised photo set (20+ images: sides, interior, odometer, chassis plate, engine bay, tyres), storage receipt.
- **Pre-export inspection & condition reporting:** condition check, photo reporting, recommendation.
- **Deregistration (export registration cancellation):** explanation of why it matters before customs.
- **Export customs clearance:** export declaration, value declaration, export permit via licensed customs broker.
- **Export documentation package:** Bill of Lading, export declaration, deregistration certificate, inspection report, invoice support.
- **EV & hybrid handling:** battery compliance documentation, carrier protocols, EV-qualified handling.
- **Destination coordination:** arrival notification, document handover, destination agent/port coordination.
- **Freight booking & scheduling:** vessel selection, booking confirmation, cut-off management.

### 4.4 Shipping Process (`process.html`)
- The 6 stages with: number, title, what we do, what you receive, typical risk we help avoid (adapted to HRB voice).
  1. Collection & booking confirmation
  2. Inland transport to yard
  3. Yard receiving & photo documentation
  4. Inspection & export preparation (deregistration / export formalities)
  5. Export customs clearance
  6. Loading, Bill of Lading & document handover
- After departure: arrival coordination & status updates.
- Operating scenarios: single vehicle, mixed container consolidation, RO-RO volume, EV/hybrid.
- What to prepare before you enquire (list of info).
- Determination: don't state specific handling timeframes as guarantees; use "typical sequence" language.

### 4.5 Destinations & Routes (`destinations.html`)
- Explanation of origin (Japan loading ports: Osaka, Nagoya, Yokohama — availability confirmed at quote) and destination ports.
- Region filter (JS): Asia-Pacific | Africa | Middle East | Europe | Americas & Caribbean | Russia & CIS.
- Destination cards with country name + a brief note category (e.g. RHD destination, import rules vary — verify with authority). Include the 40 destinations documented in research as "regions we commonly receive requests for" with disclaimer that this is a planning reference, not HRB-verified coverage, and that coverage is confirmed per enquiry.
- Six route-planning factors: vehicle condition/dimensions, origin port, destination port/service, quantity, shipping method, vessel schedule/timing.
- Import guidance disclaimer (rules change; verify with official source; RHD/LHD noted where relevant).
- CTA: "Confirm your destination" → quote form.

### 4.6 Vehicle Categories (`vehicles.html`)
- Cards/sections: passenger cars & SUVs; vans & light commercial; trucks & heavy vehicles; machinery & equipment; motorcycles; EV & hybrid; non-running/project vehicles.
- For each: method guidance (RO-RO vs container), preparation notes, requirements.
- Always: no personal items; fuel limits; condition evidence.

### 4.7 FAQ (`faq.html`)
Categorised accordion (Process, Shipping methods, Documents & customs, Vehicle preparation, Costs & quotes, Tracking & support). ~18–22 questions, each answered truthfully. Examples:
- How does vehicle shipping from Japan work?
- Should I choose RO-RO or container?
- Can you ship a non-running vehicle?
- How much fuel should be in the vehicle?
- What documents are required for export/import?
- What is deregistration and why is it needed?
- Can I leave personal items in the car?
- Does the vehicle need to be inspected before shipping?
- How is transit time determined?
- Is shipping insurance included? (No automatic insurance — clarify.)
- What information do I need to request a quote?
- Can you work with my existing logistics partner? (complement model)
- How do I track my shipment? (with placeholder for integration)
- What happens if I don't know my destination port?
- Do you handle EV/hybrid vehicles?
etc.

### 4.8 Request a Quote (`quote.html`)
Fields (validated, accessible, with helper text and error messaging):
- Contact: full name*, email*, phone/WhatsApp (optional), company (optional).
- Vehicle: vehicle type* (select: Car/SUV, Van, Truck, Machinery, Motorcycle, EV, Hybrid, Non-running/Project, Other), make*, model*, year (optional), chassis/VIN (optional), quantity* (1, 2-3, 4-6, 7-10, 10+), drivable? (Yes/No/Unsure), EV/hybrid (No/EV/Hybrid/Not sure).
- Shipping: destination country*, destination port (optional/unknown), origin/collection region in Japan (optional: auction, dealer, yard, private, other, unsure), preferred loading port (Osaka, Nagoya, Yokohama, Flexible), shipping method (RO-RO, Container, Recommend for me*), timeline (ASAP, within 2 weeks, within 1 month, 1-3 months, researching), additional requirements (textarea, max 1000).
- Consent checkbox* (privacy notice; data used to respond).
- Submit button; success state; error state.
- **Integration point documented in code + UI:** form is front-end only; a clearly labelled `submitQuote` function / comment marks where to connect an endpoint. On success UI clearly says "Request recorded in your browser — not yet sent" if no endpoint configured? Prompt: "Do not claim that form submissions are being delivered to the company unless a real backend or submission endpoint has been configured. Where backend functionality is unavailable, clearly document the integration point." So we should design success message that doesn't falsely claim sending. We can implement a `mailto:` or simulated. Best: on submit, validate and show a clear notice: "This form is not connected to a backend yet. Your details remain in this browser... To connect a submission endpoint, replace the handler in js/forms.js (submitQuote)." That's honest. We can also open a prefilled mailto? Could be an optional button. Keep honest.

### 4.9 Contact (`contact.html`)
- Placeholder contact block (email/phone/address clearly marked "to be confirmed").
- Contact form (name, email, subject/topic select, message) with same honest submission handling.
- Next steps, response expectation (no fake guarantees), map placeholder? Avoid map. Could show a "Japan-side operations — address to be confirmed" card.

---

## 5. Design Direction

**Concept:** "Port Control" — a structured, high-contrast maritime/industrial design system inspired by port signage, manifest tables, and modern freight operators. Confident, sober, precise.

**Palette**
- Deep maritime navy `#0B2239` (ink), secondary `#153B5B`, steel `#2A5375`.
- Signal amber `#E3702A` accent (used sparingly for CTAs, highlights, step numbers).
- Warm paper background `#F6F5F1`, mist surfaces `#E7ECF0`, hairline `#D3DBE2`.
- Text: `#12212E` on light; `#E9F0F5` on dark.
- Contrast checked for WCAG AA.

**Typography**
- Display/headings: `Archivo` (weights 600/700/800), tight tracking, uppercase for eyebrow labels.
- Body/UI: `Inter` (400/500/600).
- Fonts loaded locally from `assets/fonts/` (self-hosted woff2); fallback system stack.

**Layout & spacing**
- Content max width 1200px; 12-col grid; section padding clamp(4rem, 8vw, 7rem).
- Consistent 8px spacing scale; 1px hairline borders; 2–4px corner radii (restrained, no oversized rounded cards).
- Section eyebrows (uppercase, tracked, amber), large headings, short lead paragraphs.
- Numbered step indicators; manifest-style tables.

**Components**
- Header: utility bar + sticky main nav + Services dropdown.
- Buttons: primary (amber on navy / navy on light), outline, ghost link with arrow.
- Cards: service cards with image + chips; region cards; vehicle icon cards; feature items with Lucide icons.
- Tables: responsive comparison table (RO-RO vs container).
- Accordion (FAQ), tabs/filter (destinations), "method chooser" interactive tool.
- Forms: custom focus rings, inline validation, accessible labels, error/success banners.
- Footer: dark navy, 4 columns, placeholder block + pre-launch notice.

**Imagery**
- Real maritime/automotive logistics photography (car carriers, RoRo ships, container loading, port terminals, vehicle yards, ship at sea). Downloaded from Pexels/Unsplash/Pixabay and stored locally in `assets/images/`; attribution in `research/assets-sources.md`.
- No unrelated business stock photos. Each image has meaningful alt text.

**Motion (AOS)**
- `fade-up`, `fade`, and occasional `fade-right` on section headers/cards with 500–700ms durations and small delays for stagger. Disabled for `prefers-reduced-motion`. No animations that delay content.

**Icons**
- Lucide (self-hosted `lucide.min.js`), `data-lucide` attributes rendered on load. Icons consistent stroke style; no emoji.

---

## 6. Opportunities to Differentiate HRB from the References

1. **Depth where others are thin:** combine Watsu Logi's deliverable/risk-driven 6-stage process with Höegh's practical FAQ and JCL's "best for" clarity — into one coherent, honest guide.
2. **Interactive method recommendation:** a small "Which shipping method fits my vehicle?" selector (drivable? quantity? value/condition? destination RO-RO availability?) that recommends RO-RO, container, or "ask us" — more helpful than a static table.
3. **Manifest-style transparency:** show "what you receive" at every stage; show indicative-only labels where numbers are illustrative; never fake guarantees.
4. **Destination planner UI:** filterable region/country cards + import-rule disclaimer, answering "can you ship to X?" quickly.
5. **Clean, original "Port Control" visual identity** — avoids the template look of JCL/JAAFlogi and the huge-carrier corporate tone of Höegh, while staying premium.
6. **Honest conversion:** a complete quote form that mirrors real shipping inputs (like Watsu Logi's) but explicitly documents its integration point instead of pretending submissions are delivered.
7. **B2B complement messaging:** "work alongside your existing partner" scope is a useful, differentiated positioning drawn from Watsu Logi.
8. **Performance & accessibility:** self-hosted assets, semantic HTML, reduced-motion, keyboard-accessible nav/accordion/forms.

---

## 7. Placeholder / Pre-launch Checklist (must be replaced before launch)

- Email address (`hello@hrbautoshipping.example` placeholder).
- Phone / WhatsApp number (`+81 00-0000-0000` placeholder).
- Business address / operations base (shown as "Japan-side operations — address to be confirmed").
- Company legal name/registration number (if applicable).
- Privacy policy / legal pages (placeholder pages/notices).
- Quote & contact form backend endpoint (`js/forms.js` integration point).
- Real destination coverage confirmation (current destination list is a planning reference only, explicitly disclaimed).
- Real testimonial/credential sections deliberately omitted (no fabrication).
