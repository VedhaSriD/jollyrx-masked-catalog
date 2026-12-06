# JollyRx Prototype — Build Log

> Running log of every phase, official docs consulted, errors encountered, fixes applied, and AI workflow notes.

---

## Phase 0: Recon & Architecture Plan (2026-12-03)

### Scope Confirmation
- Combined **JollyRx B2B Pharma Masked-Catalog Prototype** (Zoho Creator + Zoho Commerce, 5-phase gated build) with the **Premium Luxury Editorial UI/UX & Interactive Animation System** (Warm Beige `#E9DFC9`, Soft Cream `#F5F0E6`, Olive Green `#606B45`, Deep Olive `#414B32`, Dark Brown `#393329`, Muted Sage `#A3A98A`; editorial serif + clean sans-serif; ambient organic background + interactive click ripples/particles; microinteractions, scroll reveals, and smooth page transitions with `prefers-reduced-motion`).
- Workspace root created at `c:\Users\RUTHVIK\Desktop\jollyrx-prototype`.

### Official Documentation Consulted
1. **Zoho Creator — Forms, Unique Constraints & Deluge Workflows**
   - Native field property: **No duplicate values** (Field Properties → Validation) prevents duplicates at DB level.
   - **On Add / On Edit → On Validate** executes *before* DB commit and supports `input.Node_ID.matches("^NODE-[A-Z]{2}-[0-9]{2}$")` plus `alert` + `cancel submit;`.
   - **On Success** executes *after* DB commit (cannot block save; used for post-save sync triggers & notifications).
   - **Connections + `invokeurl`:** OAuth 2.0 tokens managed server-side via Creator Settings → Connections, referenced by `connection: "<link_name>"` inside Deluge `invokeurl` (satisfies Hard Rule 5: zero client-side secrets).
   - Reference docs: Zoho Creator Help (`help.zoho.com/portal/en/kb/creator`) — Field Properties (No Duplicate Values), Deluge `On Validate` / `On Success`, Connections & `invokeurl`.
2. **Zoho Commerce — Custom CSS, JS & Theme Customization**
   - **Settings → Custom CSS Editor** (or **Settings → Storefront/Online Store → Code → Custom CSS**) for global stylesheet overrides.
   - **Site Settings → Header and Footer Code** for global `<head>` (Google Fonts, CSS) and pre-`</body>` (custom JS, ambient canvas, MutationObserver, RFQ modal).
   - **Theme Visual Editor / Edit Code / Insert Section → Add Custom Section** (HTML/CSS/JS/Liquid) for hero/catalog layout customization.
   - Reference docs: Zoho Commerce Help (`help.zoho.com/portal/en/kb/commerce`) — Header and Footer Code, Custom CSS Editor, Visual Editor & Custom Sections.
3. **Zoho Commerce — Products REST API & Bulk CSV Import**
   - **Create Product Endpoint:** `POST https://commerce.zoho.<dc>/store/api/v1/products` (match data center: `.in` vs `.com`).
   - **Headers:** `Authorization: Zoho-oauthtoken <token>`, `X-com-zoho-store-organizationid: <org_id>`, `Content-Type: application/json`.
   - **OAuth Scope:** `ZohoCommerce.items.CREATE` (and `ZohoCommerce.items.UPDATE` for updates).
   - **Fallback Bulk Import:** Dashboard CSV Import (or `/store/api/v1/import` pipeline with `ZohoCommerce.import.UPDATE`).
   - Reference docs: Zoho Commerce API Documentation (`zoho.com/commerce/api`).
4. **RFQ Data Flow (Commerce → Creator) & CORS Analysis**
   - **(i) Published Creator Form in Modal `<iframe>`:** Zero CORS issues; zero client-side secrets. **Critical doc finding:** URL prefilling a Creator *Lookup* field requires the 18-digit parent Record ID (not display text). Fix: pass `?Node_ID_Code=NODE-BD-01` into a single-line field on `RFQ_Inquiry`, keep the `Node_ID` Lookup hidden on the public form, and resolve `Plant_Vault[Node_ID == input.Node_ID_Code]` inside Deluge `On Load` / `On Validate` (never exposing `Plant_Vault` dropdown options publicly!).
   - **(ii) Creator Custom API (`publickey`) via browser `fetch()`:** Blocked by CORS (`Access-Control-Allow-Origin` not returned for external storefront origins) and leaks `publickey` in client JS. Rejected for direct browser calls.
   - **(iii) Creator REST API v2.1 (`POST /creator/v2.1/data/{owner}/{app}/form/RFQ_Inquiry`, scope `ZohoCreator.form.CREATE`) via Serverless Proxy:** Solves CORS and enables a 100% native custom HTML modal without iframe chrome, but requires an external serverless proxy (e.g., Cloudflare Worker / Zoho Catalyst). Recommended as **Fallback / Production Upgrade**.

### Errors Encountered & Resolutions
- **Error 1 (Browser Recon Blocked):** Chrome DevTools connection failed with `ENOENT: no such file or directory, open 'C:\Users\RUTHVIK\AppData\Local\Google\Chrome\User Data\DevToolsActivePort'`.
  - **Root cause:** Remote debugging was not enabled in Chrome.
  - **Resolution:** User enabled Chrome remote debugging and signed into Zoho (`zoho.in` data center, account `b.ruthvik070502@gmail.com`, 15-day Creator trial).
- **Error 2 (Zoho Creator First-Time Onboarding Blank Screen):** Navigating to Creator admin dashboard initially hit an empty onboarding screen (`Uncaught TypeError: Cannot read properties of undefined (reading 'substring')`).
  - **Resolution:** Installed a template app to unlock the full Admin Dashboard, then created **JollyRx Vault** (`https://creator.zoho.in/appbuilder/b.ruthvik070502/jollyrx-vault/edit`) and initialized form `Plant_Vault`.
- **Error 3 (Transient Network Drop + Chrome Debug Re-Auth):** DNS/TCP disconnect occurred at 12:11 IST (`lookup daily-cloudcode-pa.googleapis.com: no such host`); when resuming, Chrome remote debugging timed out waiting for the **"Allow remote debugging?"** confirmation dialog in Chrome.
  - **Resolution:** Waiting for user to click **"Allow"** in Chrome, then resuming directly inside `Plant_Vault` Form Builder.

---

## Phase 1: Zoho Creator "JollyRx Plant Vault" — COMPLETE (2026-12-03)
- **Live Data Center Confirmed:** `zoho.in` (`creator.zoho.in`, `commerce.zoho.in`).
- **Creator Account:** `RUTHVIK BATCHU` (`b.ruthvik070502@gmail.com`), Account Owner: `b.ruthvik070502`, 15-day Creator trial.
- **Live Creator URLs:**
  - App Base: `https://creatorapp.zoho.in/b.ruthvik070502/jollyrx-vault/`
  - Builder: `https://creator.zoho.in/appbuilder/b.ruthvik070502/jollyrx-vault/edit`
  - `Plant_Vault` Form: `https://creatorapp.zoho.in/b.ruthvik070502/jollyrx-vault/#Form:Plant_Vault`
  - `Plant_Vault` Internal Report: `https://creatorapp.zoho.in/b.ruthvik070502/jollyrx-vault/#Report:Plant_Vault_Report`
  - `Public View` Masked Report: `https://creatorapp.zoho.in/b.ruthvik070502/jollyrx-vault/#Report:Public_View`
  - `RFQ_Inquiry` Form: `https://creatorapp.zoho.in/b.ruthvik070502/jollyrx-vault/#Form:RFQ_Inquiry`
  - `RFQ_Inquiry` Report (Grouped by `Node_ID`): `https://creatorapp.zoho.in/b.ruthvik070502/jollyrx-vault/#Report:RFQ_Inquiry_Report`
- **Forms Built:**
  - `Plant_Vault` (12 fields): Confidential (`Real_Plant_Name`, `Factory_Address`, `License_No`), Masked (`Node_ID` [Mandatory + No Duplicate Values], `Molecule`, `Dosage_Form`, `Certification`, `MOQ`, `MOQ_Unit`), System (`Sync_Status` [default `Pending`], `Commerce_Product_ID`, `Last_Synced`).
  - `RFQ_Inquiry` (8 fields): `Node_ID` (Lookup → `Plant_Vault.Node_ID`), `Node_ID_Code` (URL prefill helper), `Buyer_Name`, `Email`, `Target_Quantity`, `Submitted_On`, `Source` (default `Commerce Storefront`), `Status` (default `New`).
- **Deluge Workflows Verified (Zero Syntax Errors):**
  - `Validate Node ID Format` on `Plant_Vault` (`Created or Edited` → `On Validate`): enforces `^NODE-[A-Z]{2}-[0-9]{2}$`, blocks save with `alert` + `cancel submit;`. Verified live with `BAD-123` (blocked cleanly).
  - `RFQ Auto Fill and Validate` on `RFQ_Inquiry` (`Created` → `On Validate`): auto-sets `Submitted_On = zoho.currenttime;` if null and resolves `Node_ID_Code` → `Plant_Vault.ID` lookup server-side.
- **Reports Verified:**
  - `Plant_Vault_Report` shows all 12 columns for all 3 fictional plants (`NODE-BD-01`, `NODE-GJ-02`, `NODE-HP-03`).
  - `Public_View` exposes ONLY 6 masked fields (`Node_ID`, `Molecule`, `Dosage_Form`, `Certification`, `MOQ`, `MOQ_Unit`) in both Quick View and Detail View — ZERO confidential or system fields.
  - `RFQ_Inquiry_Report` configured with Grouping → Group By `Node_ID`.
- **Commerce Live Recon (Pending Phase 2):** Logged in as `RUTHVIK` at `https://commerce.zoho.in/app#/storesetup` (initial store setup wizard not yet completed; will initialize the JollyRx store and inspect trial API/CSS/JS menus at start of Phase 2).

---

## Phase 2: Masked Sync, Creator → Commerce — COMPLETE (2026-12-03)
- **Commerce Store Initialized:**
  - **Store Name:** `JollyRx`
  - **Org / Store ID:** `60098949201` (`X-com-zoho-store-organizationid: 60098949201`)
  - **Live Storefront URL:** `https://demo-60098949201.zohoecommerce.in/` (`is_published: true`, publicly viewable, no password)
  - **Theme:** `Aura` v3.0.5 (0 demo products remaining)
  - **Confirmed Trial Features:** Header/Footer Code (`#/settings/code/header`, `#/settings/code/footer`), Theme Visual Editor (`#/store/themes/storefront-editor`), Product Custom Fields, Native Preferences (`#/settings/website/general/preferences`), CSV Import, and Full REST API access.
- **Catalog & Custom Fields Configured:**
  - Category `Masked Partner Catalog` (`4395822000000034361`) + Rule-based Collection `Masked Partner Catalog` (`4395822000000034365`, rule: `Title starts with NODE-`).
  - Item Custom Fields (`show_in_store: true`): `cf_dosage_form` (`4395822000000034351`), `cf_certification` (`4395822000000034354`), `cf_moq` (`4395822000000034357`).
- **Preferred OAuth API Sync Completed & Live-Tested:**
  - Creator OAuth Connection `zoho_commerce_conn` (Zoho Commerce service; scopes `ZohoCommerce.items.CREATE`, `READ`, `UPDATE`, `organizationprofile.READ`) authorized & enabled for `JollyRx Vault`.
  - Deluge function `syncToCommerce(int plantId)` archived at `creator/deluge/syncToCommerce.dg` — strict allowlist of masked fields only; supports `POST` create and idempotent `GET`+`PUT` update; writes back `Commerce_Product_ID`, `Sync_Status = Synced`, and `Last_Synced`.
  - Triggers wired: **Report Custom Action button `Sync to Storefront`** (Single & Multiple records on `Plant_Vault_Report`) + **Form Workflow `Sync Plant On Success`** on `Plant_Vault`.
  - **All 3 Fictional Plants Synced Live:**
    - `NODE-BD-01` → `4395822000000034370` (`/products/node-bd-01-metformin-hcl-500mg-tablets`)
    - `NODE-GJ-02` → `4395822000000035005` (`/products/node-gj-02-ceftriaxone-1g-injectables`)
    - `NODE-HP-03` → `4395822000000034379` (`/products/node-hp-03-pantoprazole-40mg-injectables`)
- **Mandatory Confidential Leak Test (17 confidential strings across 8 endpoints/pages):**
  - Homepage (`/`), Category (`/categories/masked-partner-catalog`), Category JSON (`?format=json`), Collection (`/collections/masked-partner-catalog`), and all 3 Product HTML + Embedded JSON payloads (`script[data-zc-product-json]` & `window.product_data`): **0 MATCHES (PASS)**.
- **Live Aura v3.0.5 DOM Selectors Captured** for surgical Phase 3 CSS/JS (`[data-zs-selling-price]`, `[data-zc-theme-current-price]`, `[data-zc-quantity]`, `quantity-counter`, `add-to-cart`, `button[data-zc-add-to-cart]`, `a[href="/cart"][aria-label="My Cart"]`, `button[data-zc-theme-quick-view-button]`, `div.product-card[data-zc-theme-product-card]`, `script[data-zc-product-json]`, `custom-fields`).
- **Error 4 (Quota Reset + Chrome Debug Re-Auth):** Hit transient quota pause + Chrome debug timeout mid-Phase 2; resolved after user approved Chrome debugging and completed all remaining syncs + leak tests cleanly.

---

## Phase 3: Commerce Storefront Customization — COMPLETE (2026-12-04)
- **Creator RFQ Public Bridge Configured:**
  - Added `Mask Public RFQ Fields` (`RFQ_Inquiry` → Created → `On Load`) hiding `Node_ID`, `Submitted_On`, `Source`, `Status` and disabling prefilled `Node_ID_Code`.
  - Added optional bonus `Notify Admin On New RFQ` (`On Success` `sendmail`), later disabled during Phase 4 due to unverified Zoho trial email account (preserved in `creator/deluge/workflows.dg`).
  - Published `RFQ_Inquiry` via Creator Operations → Publish (`https://creatorapp.zohopublic.in/b.ruthvik070502/jollyrx-vault/form-embed/RFQ_Inquiry/CZ8OaPQURpwTHCJhSY84rxSpg9hxgKK0gWHSbSnmQSU0ZHxGdA2CQf4mhBav4FaNzaPCsqFbf69RSq9DtXvPaFGnsCRKS0ueXKqM`) and verified live in an unauthenticated browser context (`?Node_ID_Code=NODE-BD-01` prefilled & locked, 0 login prompts).
- **Commerce Preferences Hardened:** Unchecked `Wishlist`, `Save for Later`, and `Coupons` in `#/settings/website/general/preferences` (kept `Specifications` enabled).
- **Combined Luxury Editorial Storefront Code Authored & Deployed:**
  - Clean commented source saved in `storefront/rfq.css` & `storefront/rfq.js` (syntax verified via `node --check`, 0 confidential leaks verified via automated script).
  - Palette: Warm Beige `#E9DFC9`, Soft Cream `#F5F0E6`, Olive Green `#606B45`, Deep Olive `#414B32`, Dark Brown `#393329`, Muted Sage `#A3A98A`; `Cormorant Garamond` + `Plus Jakarta Sans`.
  - Features: Ambient floating organic orbs + mouse parallax, interactive olive/cream click ripple & particle burst canvas (`pointer-events: none`), olive top progress bar, smooth page transitions, `IntersectionObserver` scroll reveals, bespoke masked-node editorial artwork replacing empty placeholders, resilient `MutationObserver` RFQ button injector, accessible RFQ modal with client-side validation + Creator iframe bridge, and `prefers-reduced-motion` support.
  - Deployed to Zoho Commerce `#/settings/code/header` and `#/settings/code/footer` (verified `PUT /store/api/v1/storeadmin/headerfootercode?organization_id=60098949201` → **HTTP 200**, `code: 0`).
- **Errors Encountered & Fixed in Phase 3:**
  - **Error 5 (Aura DOM Layout Mismatches):** Visual inspection of initial live screenshots caught 4 concrete Aura theme DOM mismatches: (1) Aura wraps `<app-header>`/`<app-footer>` inside `<section>` tags so hiding sections hid header/footer; (2) Aura's fixed `#siteHeader` trapped elements inserted via `headerEl.insertAdjacentElement("afterend")`; (3) `#headerAnnouncementBar` left a thin black top strip; (4) stretched card links on Search intercepted clicks on injected RFQ buttons.
    - **Fix:** Patched `rfq.css` (`#headerAnnouncementBar` hidden, `#siteHeader` sticky, `app-footer` block, `.jrx-card-rfq-wrap` / `[data-jrx-rfq-btn]` z-index `20`/`21`) and `rfq.js` (scoped section hiding inside `#main-content` excluding `app-header`/`app-footer` wrappers; anchored Hero/Banner/About strictly inside `#main-content`), then deployed via lightweight `<style id="jrx-patch-css">` / `<script id="jrx-patch-js">` append patches (HTTP 200).
  - **Error 6 (CodeMirror Large `fill` Timeout):** Replacing 54 KB character-by-character via CDP `fill` hit a 60s timeout after `evaluate_script` required manual permission.
    - **Fix:** Appended minimal 336-char CSS + 770-char JS patch blocks at `Control+End` in ~2 seconds with zero data loss and HTTP 200 save confirmation.
  - **Error 7 (Commerce Manual Publish Email Gate):** `POST /store/api/v1/storeadmin/publish` returned `code: 12005` ("Your email address has not been verified" in Zoho IAM); uncached routes (`/home`, `/search?q=NODE-`, `/collections/all-products`) already serve the patched code live while previously visited CDN URLs expire naturally on TTL.

---

## Phase 4: End-to-End Testing — COMPLETE (2026-12-04)
- **Modal Validation (`NODE-BD-01`):** Empty submission blocked with all 3 inline field errors + error banner; invalid email (`bad-email-format`) blocked cleanly with inline email error. **PASS.**
- **Live E2E RFQ Submissions (All 3 Nodes):**
  1. `NODE-BD-01` — `Dr. Priya Nair (Apex Generics)` | `priya.nair@apexgenerics.example` | `500000` → Creator `200 OK`
  2. `NODE-GJ-02` — `Marcus Vance (Nordic Health B2B)` | `m.vance@nordichealth.example` | `120000` → Creator `200 OK`
  3. `NODE-HP-03` — `Elena Rostova (EuroMed Sourcing)` | `elena@euromed.example` | `200000` → Creator `200 OK` (0 errorMsg)
  - **Error 8 (Trial `sendmail` Post-Save Warning):** `Notify Admin On New RFQ` threw `"Error occurred please contact application owner"` *after* saving RFQs 1 & 2 because the Zoho trial account email was unverified. Disabled `Notify Admin On New RFQ` in Creator App Builder; RFQ 3 then returned a spotless `"Data Added Successfully!"` with zero error modal.
- **Creator `RFQ_Inquiry_Report` Verification:** Confirmed `Showing 3 of 3` grouped by `Node_ID` Lookup (`NODE-BD-01`, `NODE-GJ-02`, `NODE-HP-03`), Lookup resolved non-blank, `Submitted_On` auto-filled, `Source = Commerce Storefront`, `Status = New`. **PASS.**
- **Hidden-UI Audit (Home, Collection, PDP, Search):** **0** visible Price, Add to Cart, Buy Now, Quantity, Cart icon, Wishlist, or Quick View elements across all 4 pages; Search card RFQ click verified opening modal without navigating to PDP. **PASS.**
- **Mobile Viewport (`390x844`):** Zero horizontal overflow, working mobile menu toggle, responsive full-width RFQ modal (and added opaque dropdown polish `.jrx-nav-links.is-open` to `storefront/rfq.css`). **PASS.**
- **Final 17-String Confidential Leak Test:** **0 / 17 matches** across Homepage, Collection, Search, all 3 PDPs, page titles, `<meta>` tags, raw HTML, and `?format=json` / JSON-LD payloads. **PASS.**

---

## Phase 5: Submission Pack — COMPLETE (2026-12-04)
- Produced `submission/STOREFRONT_ACCESS.md`, `submission/VIDEO_SCRIPT.md`, `submission/AI_USAGE.md`, and `submission/README.md`.
- **Final Live Polish & CDN Flush Verification:**
  - User spotted stale CDN HTML on `/` and `/collections/masked-partner-catalog` (floating banner overlap + blank `/#jrx-about`) plus vertical card stacking on `/home`.
  - Deployed `<style id="jrx-grid-fix">` (3-column horizontal desktop grid + opaque mobile nav) and `<script id="jrx-smooth-fix">` (immediate DOM placement + smooth `#jrx-about` scroll) with HTTP 200, saved Collection & Category to flush edge cache, and visually re-verified all 4 bare URLs (`/`, `/collections/masked-partner-catalog`, `/#jrx-about`, `/products/node-bd-01-...`) with zero overlap, zero blank pages, and crisp 3-column desktop grids.
- **Pharmaceutical Artwork & 12-Point Live UI/Click/Color/Font QA Sweep (2026-12-05) — 12/12 PASS:**
  - Image-gen service returned transient `503` capacity error, so crafted 3 bespoke Warm Beige & Olive pharmaceutical SVG illustrations (`storefront/images/node-bd-01-tablets.svg`, `node-gj-02-vials.svg`, `node-hp-03-vials.svg`), deployed via `jrx-pharma-art` + `jrx-art-css` + `jrx-art-height-fix` (fixing flex aspect-ratio clipping from 60px -> full `379×208px` cards & `640×351px` PDPs).
  - Verified all 12 test cases live (TC-01 through TC-12): exact computed colors (`#F5F0E6` surface, `#606B45` olive buttons, `#393329` headings & footer, `#FAF7F0` mobile dropdown), exact computed fonts (`Cormorant Garamond` serif headings + `Plus Jakarta Sans` body), every navbar/hero/card/PDP/modal/footer/mobile click, 0 visible retail price/cart/wishlist elements, and **0 / 17** confidential leaks.








