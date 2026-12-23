# AGENT PROMPT: EV Charging Network Finder and Session Estimator

## Step 0: Work inside this folder
This `AGENT_PROMPT.md` is already inside `ev-charging/`. Build every project file inside this same folder. Do not create a nested project folder.

```
ev-charging/
├── AGENT_PROMPT.md
├── README.md
├── index.html          # network overview, station search, cost estimator
├── station.html        # station details (reads ?id=...)
├── plan.html           # charging plan details and inquiry
├── policy.html
└── assets/
    ├── CREDITS.md
    ├── css/style.css
    ├── img/             # local fallback SVGs, logo and favicon
    └── js/
        ├── config.js    # brand, contact, indicative tariffs and storage keys
        ├── data.js      # stations, connectors, tariffs, plans and FAQs
        ├── app.js       # station filtering and estimator
        ├── station.js   # station detail and compatibility display
        └── plan.js      # plan selection and WhatsApp inquiry
```

## Goal
Build a distinctive **EV charging network** website for electric-car drivers in Bangladesh. Help visitors find example charging locations, compare connector types and power ratings, estimate a session cost from an indicative tariff, and ask about a charging plan. There is no live charger API, navigation service, reservation system or payment processing: sample station status must be labelled clearly and never presented as real-time.

## Quality bar and tech rules
- Premium, commercially usable design with its own visual identity, not a generic dashboard.
- Pure HTML/CSS/vanilla JavaScript, Tailwind CDN and pinned Lucide CDN. No framework, build tools or backend.
- Central design tokens in CSS variables and Tailwind config; responsive type, consistent spacing and clear component states.
- Light and dark themes of equal quality; saved theme toggle, system default, no-flash inline initialization, theme-color update and light print styles.
- Mobile-first at 360px, keyboard accessible, WCAG AA contrast, semantic landmarks, reduced-motion support and 44px touch targets.
- Use realistic local copy and taka. No lorem ipsum, fake live data or unsupported charging/vehicle claims.
- Relevant copyright-free CDN photography only (Unsplash, Pexels or Pixabay), optimized URLs, alt text, lazy loading, local SVG fallbacks and complete `assets/CREDITS.md`.
- Every page gets unique title/description, Open Graph tags, SVG favicon and appropriate JSON-LD. No heavy dependencies.

## Design direction: "Current / Coast"
- Mood: precise, optimistic and clean. Deep ink `#101923`, mist `#F3F7F6`, electric teal `#00A88F`, lime `#C9E85A`, slate `#52616B`.
- Use fine route lines, connector-pin motifs, clear energy units and strong numerical typography; keep gradients controlled.
- Hero signature: a charging-plug silhouette/illustration integrated with a route-like line and an estimator panel.
- Station cards emphasize connector, kW, operating notes and access details. A sample status must be labelled "Example data — confirm before travel".

## Pages and functionality
### `index.html`
1. Header with Find a charger, How it works, Plans and support.
2. Hero with area search, connector filter and cost-estimator CTA.
3. Interactive station list/map-like schematic. The schematic is illustrative, not a live map.
4. Filter by district/area, connector type and power band; show clear no-results/reset state.
5. Cost estimator using session energy (kWh) and configured indicative rate; show calculation.
6. Connector/charging guide, home-vs-public overview, membership plans, FAQs and footer.

### `station.html?id=...`
- Unknown station gets an accessible not-found state.
- Display address/area, connector types, rated kW, access instructions, amenities and operator contact placeholder.
- Distinguish example/demo status from confirmed availability. Include compatibility guidance without promising a fit for every vehicle.
- Provide "Ask about this station" CTA with station ID and preferred visit window.

### `plan.html`
- Compare clearly defined sample plans, billing period, any included units and overage terms.
- Estimate a session cost with transparent units and formula; validate non-negative input and handle zero/missing values.
- Inquiry form gathers name, phone, vehicle model (optional), preferred plan and questions; draft may be saved locally.
- Submit opens an encoded WhatsApp message. Do not take payment, reserve a charger or claim a plan is activated.

### `policy.html` and `README.md`
- Include privacy, indicative pricing, charging safety and inquiry terms, with linkable sections.
- Explain config/data editing, tariff assumptions, station data, image credits, WhatsApp setup and static hosting.

## Data and config
Suggested `data.js` shapes:
```js
stations: [{ id, name, district, address, connectors: [{ type, maxKw }],
             access, amenities: [], sampleStatus, statusNote }]
plans: [{ id, name, price, billingPeriod, includedKwh, overageRate, features: [] }]
```
Keep editable contact, currency, indicative tariff and storage keys in `config.js`. Label assumptions; do not imply this is a real charging operator.

## WhatsApp message shape
```text
⚡ CHARGING NETWORK INQUIRY — Ref: EV-...
👤 Name: ... · 📞 ...
📍 Station: ... · 🔌 Connector: ...
🚘 Vehicle: ... · 🗓️ Preferred visit: ...
🔋 Estimated session: ... kWh · Approx. cost: ৳...
📋 Plan question: ...
```
Only open `wa.me` after the visitor chooses to continue; no message is sent automatically. Skip blank optional fields and encode the full text.

## Quality checklist
- [ ] Static files work by opening `index.html` directly; everything stays in `ev-charging/`.
- [ ] Sample station state is explicitly non-live on every relevant view.
- [ ] Search/filter, connector details, rate calculation and inquiry validation work.
- [ ] No payment, live navigation, booking or availability claims are fabricated.
- [ ] Both themes, keyboard use, responsive layouts and reduced motion are considered.
- [ ] All image credits/fallbacks, metadata, README and policies are complete.

## Output
Build `index.html`, `station.html`, `plan.html`, `policy.html` and `README.md` in that order. Write complete files with no TODO placeholders. Finish with a concise guide to editing station data, indicative rates, contact details and WhatsApp.
