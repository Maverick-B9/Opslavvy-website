# Opslavvy Content Audit

Source of truth: `https://avinashmaladkar.wixsite.com/opslavvy` (raw extractions in `content/*.md`).
Note: `/about-1-1` was skipped as requested (unedited Wix template filler).

| Page | Wix Route | Sections & Content | Status | Notes |
| --- | --- | --- | --- | --- |
| `index.html` | `/` | Hero (`Building Next-Level E-Commerce Journeys...`, lead, `Discover More`) | Matched | Preserved in Parcel Route hero |
| `index.html` | `/` | 5 Service Areas & 24 Services (`Website Development and Management`, `Marketplace Services`, `Digital Marketing`, `Social Media`, `Operations Management and Solutions`) | Matched | Rendered on the 5-station Parcel Route; typos from Wix (`Catalouguing`, `Handeling`) normalized |
| `index.html` | `/` | Mission & Vision cards | Matched | Stray trailing quote marks from Wix removed |
| `index.html` | `/` | Why Opslavvy? (`Why Choose Our Comprehensive Ecommerce Solutions?`, backend support) | Matched | Preserved in dark band |
| `index.html` | `/` | Our Clients (`Red Flame`, `Cool Colors`, `House of Aldeno`, `T Base`) | Fixed | Replaced text-only links with real client logos on `#16252b` ink tiles linking to client sites |
| `index.html` | `/` | Ready to Transform Your Business? + `Get Started Now` CTA | Matched | Preserved |
| `services.html` | `/services-2` | `Our Services` (5 cards, 24 items) | Matched | Preserved |
| `services.html` | `/services-2` | `Contact` form + Facebook & Instagram links | Fixed | Removed extra `Phone` field not present on Wix; kept `First Name`, `Last Name`, `Email*`, `Message`; wired Formspree + fallback + real social icons |
| `about.html` | `/about-1` | `About Us` intro, `Why Choose OPSLAVVY?` (5 pillars), backend band, CTA | Matched | Preserved 1:1 |
| `platform.html` | `/marketplace-operations-platform` | All 11 sections (`One workspace...`, `Supported sales channels`, `Product and catalogue management`, `Central inventory synchronization`, `Unified order management`, `Shipping labels and invoices`, `Marketplace reports and reconciliation`, `Client reporting portal`, `Official marketplace authorization`, `Marketplace availability notice`, `Request a demonstration` CTAs) | Fixed | Rebuilt from meta-description stub into full 11-section page |
| `pricing.html` | `/platform-pricing` | `Platform Pricing`, `Pricing is based on` (14 items), `Costs that may be separate` (11 items), `Customized quotation` | Matched | Preserved 1:1 |
| `get-started.html` | `/get-started` | Hero (`Empower Your eCommerce Business`), intro, lead form (`First name*`, `Last name*`, `Email*`, `Phone*`) | Fixed | Added Wix placeholders, Formspree handler, honeypot, inline validation, success/error states, and mailto fallback |
| `privacy-policy.html` | `/privacy-policy` | Effective date `2 August 2026`, Sections 1–18, `No sale of data` callout | Fixed | Replaced placeholder with exact original legal text |
| `terms-of-service.html` | `/terms-of-service` | Effective date `2 August 2026`, Sections 1–18 | Fixed | Replaced placeholder with exact original legal text |
| `data-deletion.html` | `/data-deletion` | `Disconnecting a marketplace` (6 steps), `Submit a deletion request` (10 items), `Verification`, `Processing`, `Shopify requests` | Fixed | Replaced placeholder with exact original text |
| `cookie-policy.html` | `/cookie-policy` | Effective date `2 August 2026`, `What are cookies?`, 4 cookie types, `Managing cookies`, `Changes`, `Contact` | Fixed | Replaced placeholder with exact original text |
| `platform-support.html` | `/platform-support` | `We provide support for` (18 items), `Before submitting a request`, `Contact support`, `Recommended support details` | Fixed | Replaced placeholder with exact original text |
| `platform-security.html` | `/platform-security` | `Official authorization`, `Security practices` (14 items + `Publication caution`), `User responsibilities` (6 items), `Report a security issue` | Fixed | Replaced placeholder with exact original text |
| `service-providers-and-subprocessors.html` | `/service-providers-and-subprocessors` | `Service provider categories` (9 items + caution), `Provider changes`, `Contact` | Fixed | Replaced placeholder with exact original text |

## Items Not Retrieved as Standalone Media
- `GettyImages-1291545811 3.mov` (stock particle sphere background video on Wix Home CTA) and Wix-generated particle/wave shader backgrounds were not downloaded; the Parcel Route CSS/SVG design language is used instead.
- No `<table>` elements, accordions, or tabs were present on any of the 13 extracted Wix pages.
