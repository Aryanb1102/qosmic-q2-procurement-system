# QOSMIC Procurement Command Center

Static `Next.js + TypeScript + Tailwind` prototype for Question 2 of the QOSMIC Founder’s Office assessment.

## What this is

- A zero-cost static procurement operations dashboard
- Seeded with local TypeScript data only
- No backend, database, authentication, paid APIs, or real email sending
- Designed for GitHub Pages deployment via static export

This prototype demonstrates:

1. Dashboard
2. Internal Request Form
3. Custom Machining Checklist
4. Vendor Database
5. RFQ and Vendor Selection
6. Fast-Track Catalog Path
7. PO Tracker
8. International Shipment Tracker
9. Incoming Inspection
10. Vendor Scorecard
11. Email Templates
12. AI Automation Map
13. Sheets/Airtable Template Schema
14. Cost Model / Tool Stack
15. Architecture

## Recommended real operating stack

`Google Form or Tally Form -> Google Sheet or Airtable -> Apps Script/Gmail automation -> Slack alerts -> Drive folders -> inspection records -> vendor scorecards`

This app is the assessment prototype only. The recommended real operating setup is intentionally lightweight, usable by one non-developer, and targeted to stay under `$200/month`.

The `Sheets/Airtable Template Schema` page shows the recommended no-code operating database structure that can be implemented in Google Sheets, Airtable, or Notion, while the submitted webapp remains the working prototype.

## Local setup

Requirements:

- Node.js 20+ recommended
- npm

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Static build

Create the production export:

```bash
npm run build
```

The static site will be generated in `out/`.

## GitHub Pages deployment

This project uses `output: "export"` and is safe for GitHub Pages.

If deploying to a repository named `04_Procurement_Webapp`, set the base path during build:

```bash
set NEXT_PUBLIC_BASE_PATH=/04_Procurement_Webapp
npm run build
```

Optional alternative:

```bash
set GITHUB_PAGES_REPO=04_Procurement_Webapp
npm run build
```

Then publish the contents of `out/` to GitHub Pages.

If deploying with GitHub Actions, keep the same environment variable so assets resolve correctly from the repository subpath.

## Prototype constraints

- Static export only
- No backend
- No database
- No authentication
- No paid APIs
- No real emails, only copyable drafts
- Typed seed data and browser logic only

## Screenshot checklist

Capture these views after running locally:

1. Dashboard
2. Request form showing approval path
3. Custom machining checklist
4. RFQ comparison
5. PO tracker with 5 sample POs
6. Shipment tracker
7. Incoming inspection optical checklist
8. Rejection workflow/email
9. Vendor scorecard
10. Cost model
