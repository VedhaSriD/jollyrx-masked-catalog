# JollyRx B2B Pharma Prototype — 3-Minute Demo Video Script

**Target Duration:** 3:00 (180 seconds)
**Tabs to Keep Open Before Recording:**
1. Architecture diagram (from `submission/README.md`)
2. Zoho Creator `Plant_Vault_Report` & `Public_View` (`jollyrx-vault`)
3. Zoho Commerce Storefront (`https://demo-60098949201.zohoecommerce.in/home`)
4. VS Code open to `creator/deluge/syncToCommerce.dg`, `storefront/rfq.css`, `storefront/rfq.js`
5. Zoho Creator `RFQ_Inquiry_Report` (grouped by `Node_ID`)

---

## [0:00 – 0:20] Problem & Two-Tier Masked Architecture
**Visual:** Show the architecture diagram in `submission/README.md`.
**Narration:**
> "In B2B pharmaceutical contract manufacturing, buyers need technical specs—molecule, dosage form, WHO-GMP or Schedule M certification, and MOQ—before requesting a quote. But if a marketplace reveals the factory name, address, or drug license upfront, buyers can bypass the platform directly.
> JollyRx solves this with a strict two-tier Zoho architecture: **Zoho Creator** acts as the private Internal Plant Vault, while **Zoho Commerce** serves a public, identity-protected storefront that only ever receives allowlisted masked data."

---

## [0:20 – 1:10] Zoho Creator: Private Vault, Validation & Live Masked Sync
**Visual:** Switch to `JollyRx Vault` in Zoho Creator (`Plant_Vault_Report` → `Public View` → `Validate Node ID Format` workflow → click `Sync to Storefront`).
**Narration:**
> "Inside Zoho Creator's `JollyRx Vault`, our `Plant_Vault` form stores confidential partner data—real plant name, factory address, and drug license number—alongside public masked specs keyed by a unique `Node_ID`.
> A server-side Deluge `On Validate` script enforces the `NODE-XX-00` format and blocks invalid saves automatically. Notice how our `Public View` report strips every confidential column in both list and detail views.
> To push approved nodes to the storefront, we wired a server-side OAuth Connection (`zoho_commerce_conn`) and a Deluge function `syncToCommerce`. Clicking **Sync to Storefront**—or saving a plant—sends an allowlisted REST payload to Zoho Commerce with zero confidential fields and writes back the `Commerce_Product_ID`, `Sync_Status`, and timestamp."

---

## [1:10 – 2:10] Zoho Commerce: Luxury Editorial Masked Catalog & Live RFQ Flow
**Visual:** Switch to `https://demo-60098949201.zohoecommerce.in/home` → click background to show subtle olive ripple → browse `Masked Partner Catalog` → open `NODE-BD-01` PDP → open RFQ Modal → trigger empty/invalid-email validation → submit a valid RFQ.
**Narration:**
> "Here is the public JollyRx storefront on Zoho Commerce. We redesigned Aura's default retail storefront into a refined warm-beige and olive editorial experience—complete with subtle ambient motion, interactive click ripples, smooth transitions, and bespoke masked-node cards.
> Notice across the homepage, catalog, product detail page, and search results: retail pricing, quantity selectors, Add to Cart, Buy Now, cart icons, and wishlists are completely eliminated. Only the Node ID, molecule, dosage form, certification, and MOQ appear.
> Clicking **Request Quote (RFQ)** opens an accessible modal with the Node ID locked read-only. Client-side validation catches empty fields and invalid emails immediately. Once valid, the modal prefills our published Zoho Creator `RFQ_Inquiry` form—keeping zero API secrets in client-side JavaScript and avoiding browser CORS blocks."

---

## [2:10 – 2:40] Code Walkthrough: Deluge, CSS/JS & Zero-Leak Bridge
**Visual:** Quick scroll through `syncToCommerce.dg`, `rfq.css`, and `rfq.js` in editor.
**Narration:**
> "Under the hood, `syncToCommerce.dg` uses a strict field allowlist and idempotent `POST`/`PUT` calls to Zoho Commerce `/store/api/v1/products` with the `X-com-zoho-store-organizationid` header and server-side OAuth Connection.
> On the storefront, `rfq.css` uses live-inspected Aura DOM selectors to suppress retail UI with `display: none !important`, while `rfq.js` runs a `MutationObserver` so RFQ buttons survive dynamic filtering and search, alongside `prefers-reduced-motion` accessibility."

---

## [2:40 – 3:00] Verified Creator Results & AI-Assisted Workflow
**Visual:** Switch to Creator `RFQ_Inquiry_Report` showing all 3 submitted RFQs grouped by `Node_ID`, then briefly flash `docs/BUILD_LOG.md`.
**Narration:**
> "Back in Zoho Creator, all three live RFQs appear grouped by `Node_ID`—our `On Validate` Deluge script resolved each masked `Node_ID_Code` to its `Plant_Vault` Lookup automatically without ever exposing the plant list publicly. And our automated 17-string leak test confirmed zero confidential strings across every storefront page and JSON payload.
> Everything—including official Zoho doc checks, DOM bugs caught live, and fixes—is recorded transparently in our `BUILD_LOG.md`. Thanks for watching!"
