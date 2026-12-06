# JollyRx — B2B Pharma Masked-Catalog Prototype (Zoho Creator + Zoho Commerce)

An identity-protected B2B pharmaceutical contract-manufacturing prototype built on **Zoho Creator** (private plant vault + RFQ ledger) and **Zoho Commerce** (public Luxury Editorial Warm Beige & Olive masked storefront), engineered with **zero confidential data leakage** and **zero client-side API secrets**.

---

## Architecture & Data Flow

```mermaid
flowchart LR
    A["Zoho Creator: JollyRx Vault<br/>(PRIVATE)"] -->|"Allowlisted Masked Payload ONLY<br/>(Deluge syncToCommerce + OAuth Connection)"| B["Zoho Commerce: JollyRx Storefront<br/>(PUBLIC — Aura v3.0.5 + Luxury Editorial UI)"]
    B -->|"Buyer clicks Request Quote (RFQ)<br/>Client Validation -> Published Creator Form Iframe<br/>(?Node_ID_Code=NODE-XX-00)"| C["Zoho Creator: RFQ_Inquiry<br/>(On Load masks fields;<br/>On Validate resolves Plant_Vault Lookup)"]
    C --> D["RFQ_Inquiry_Report<br/>(Grouped by Node_ID)"]
```

### Hard Security Guarantees Verified
1. **Zero Identity Leakage (`0 / 17` Confidential Strings):** Real Plant Name, Factory Address, and License No. never leave Zoho Creator. Audited across Homepage, Collection, Category JSON, Search, all 3 Product HTML pages, `<meta>` tags, and embedded `?format=json` payloads.
2. **Zero Retail Checkout UI (`0` Visible Elements):** Price (`₹0.00`), Compare-at price, Add to Cart, Buy Now, Quantity selector, Cart icon, Wishlist, Quick View, and Coupons are hidden across Home, Collection, PDP, and Search (both CSS `display:none !important` and Zoho Commerce Store Preferences).
3. **Zero Client-Side Secrets:** Commerce sync runs strictly server-side via Creator OAuth Connection (`zoho_commerce_conn`), and storefront RFQ submission uses the CORS-free published `RFQ_Inquiry` embed form with server-side Deluge Lookup resolution.

---

## Luxury Editorial Design & Motion System
- **Palette:** Warm Beige `#E9DFC9`, Soft Cream `#F5F0E6`, Olive Green `#606B45`, Deep Olive `#414B32`, Dark Brown `#393329`, Muted Sage `#A3A98A`.
- **Typography:** `Cormorant Garamond` (editorial serif headings) + `Plus Jakarta Sans` (clean sans-serif UI).
- **Motion & Accessibility:** Ambient floating organic orbs + mouse parallax, interactive olive-and-cream click ripple/particle canvas (`pointer-events: none`), olive top progress bar, smooth page transitions, `IntersectionObserver` scroll reveals, responsive mobile layout (`390x844` verified), and full `prefers-reduced-motion` support.

---

## End-to-End Verification Summary
| Phase | Milestone | Status |
|---|---|---|
| **Phase 0** | Official Zoho docs recon, CORS evaluation, architecture plan | ✅ Verified |
| **Phase 1** | `JollyRx Vault`: `Plant_Vault` (12 fields), `RFQ_Inquiry` (8 fields), regex `On Validate` (blocked `BAD-123`), Internal + `Public View` + Grouped RFQ reports, 3 fictional plants | ✅ Verified |
| **Phase 2** | Commerce Org `60098949201`, `Masked Partner Catalog`, Custom Fields (`cf_dosage_form`, `cf_certification`, `cf_moq`), live OAuth `syncToCommerce` (`POST`/`PUT`), `Sync to Storefront` button, 0/17 leak test | ✅ Verified |
| **Phase 3** | Luxury Beige/Olive CSS/JS deployed to Commerce Header & Footer Code (HTTP 200), Aura DOM layout bugs patched, bespoke Node cards & accessible RFQ modal live | ✅ Verified |
| **Phase 4** | Empty & invalid-email validation, 3 live RFQs (`NODE-BD-01`, `NODE-GJ-02`, `NODE-HP-03`) verified in Creator grouped by `Node_ID`, Hidden-UI audit (0/4 pages), Mobile `390x844` test, Final 0/17 leak test | ✅ Verified |
| **Phase 5** | Submission pack (`STOREFRONT_ACCESS.md`, `VIDEO_SCRIPT.md`, `AI_USAGE.md`, `README.md`) & complete `docs/BUILD_LOG.md` | ✅ Complete |

---

## Repository File List
- `docs/BUILD_LOG.md` — Complete chronological engineering log (docs cited, errors hit, root causes, fixes)
- `creator/deluge/syncToCommerce.dg` — Server-side allowlisted OAuth sync function (`POST` create + idempotent `PUT` update)
- `creator/deluge/workflows.dg` — All Creator Deluge workflows (`Node_ID` regex validation, `On Success` sync, public `On Load` masking, `RFQ_Inquiry` Lookup resolver, optional admin email alert)
- `storefront/rfq.css` — Clean, commented Luxury Editorial Warm Beige & Olive stylesheet + Aura retail-UI suppression rules
- `storefront/rfq.js` — Clean, commented interactive background, click ripple canvas, MutationObserver RFQ injector, bespoke Node artwork, and accessible validated RFQ modal
- `storefront/header-injection.html` & `storefront/header-injection.min.html` — Zoho Commerce Header Code payloads
- `storefront/footer-injection.html` & `storefront/footer-injection.min.html` — Zoho Commerce Footer Code payloads
- `submission/STOREFRONT_ACCESS.md` — Public storefront URLs, Creator Vault URLs, and trial verification notes
- `submission/VIDEO_SCRIPT.md` — Timestamped 3-minute walkthrough script
- `submission/AI_USAGE.md` — ~250-word AI usage, validation, debugging, and production-readiness write-up
- `submission/README.md` — This overview document
