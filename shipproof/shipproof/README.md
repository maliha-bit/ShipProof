# ShipProof: frontend prototype

This is a clickable prototype of **ShipProof** (Aethermind 2026): a tool that turns scattered LC, document and customs follow-ups into steps that each have an owner, a deadline and SMS escalation.

All data is sample data. Names, banks and amounts are invented.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run build:single   # one self-contained dist/index.html
```

## Screens (hash routes)

| Route | Screen | What you can do |
|---|---|---|
| `#owner` | Risk dashboard | See money at risk, escalate the most urgent shipment, filter shipments, open a file |
| `#shipment` | Shipment file | Review LC fields read by AI (low-confidence ones are highlighted), confirm them, upload a document, see the steps and their owners |
| `#clerk` | Clerk link | The no-login Bangla/English phone view: add a photo as proof and tap Done. The step clears on the dashboard |
| `#carbon` | Carbon Proof | See emissions per kg for one order, flag the unusual diesel jump, copy an evidence summary |

## Structure

```
src/
  components/  Sidebar, Icon, Img (photo with drawn fallback), StatCard, StatusPill, StepTimeline, Toast
  pages/       OwnerPage, ShipmentPage, ClerkPage, CarbonPage
  hooks/       useHashRoute (#name routing)
  utils/       data.js (sample data), format.js (Tk formatting with lakh grouping)
  styles/      global.css (design tokens, light and dark themes, responsive)
  assets/      (empty: images are remote stock photos)
```

## Assets

- Photos: Unsplash (https://unsplash.com), loaded by URL. If a photo can't load, `Img` draws a container-yard illustration in its place.
- Fonts: Plus Jakarta Sans and Hind Siliguri (for Bangla), from Google Fonts.
- Icons: inline SVG paths written for this project.
