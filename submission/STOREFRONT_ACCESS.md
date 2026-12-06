# JollyRx Storefront & Vault Access Links

## Public Storefront (Zoho Commerce — India DC)
- **Primary Storefront URL:** https://demo-60098949201.zohoecommerce.in/ *(publicly accessible — no storefront password required)*
- **Homepage (direct route):** https://demo-60098949201.zohoecommerce.in/home
- **Masked Partner Catalog (Collection):** https://demo-60098949201.zohoecommerce.in/collections/masked-partner-catalog
- **Masked Partner Catalog (Category):** https://demo-60098949201.zohoecommerce.in/categories/masked-partner-catalog
- **Search Nodes:** https://demo-60098949201.zohoecommerce.in/search?q=NODE-
- **Product Detail Pages (3 Synced Masked Nodes):**
  - `NODE-BD-01`: https://demo-60098949201.zohoecommerce.in/products/node-bd-01-metformin-hcl-500mg-tablets
  - `NODE-GJ-02`: https://demo-60098949201.zohoecommerce.in/products/node-gj-02-ceftriaxone-1g-injectables
  - `NODE-HP-03`: https://demo-60098949201.zohoecommerce.in/products/node-hp-03-pantoprazole-40mg-injectables

## Private Internal Vault (Zoho Creator — India DC, Auth Required)
- **Live App:** https://creatorapp.zoho.in/b.ruthvik070502/jollyrx-vault/
- **`Plant_Vault` Internal Report (Confidential + Masked):** https://creatorapp.zoho.in/b.ruthvik070502/jollyrx-vault/#Report:Plant_Vault_Report
- **`Public View` Masked Report (6 Public Columns Only):** https://creatorapp.zoho.in/b.ruthvik070502/jollyrx-vault/#Report:Public_View
- **`RFQ_Inquiry` Report (Grouped by `Node_ID`):** https://creatorapp.zoho.in/b.ruthvik070502/jollyrx-vault/#Report:RFQ_Inquiry_Report
- **Published Public `RFQ_Inquiry` Form Embed (used inside Commerce modal):**
  `https://creatorapp.zohopublic.in/b.ruthvik070502/jollyrx-vault/form-embed/RFQ_Inquiry/CZ8OaPQURpwTHCJhSY84rxSpg9hxgKK0gWHSbSnmQSU0ZHxGdA2CQf4mhBav4FaNzaPCsqFbf69RSq9DtXvPaFGnsCRKS0ueXKqM`

## Zoho Trial Account Operational Note
- **Organization ID:** `60098949201` (Theme: Aura v3.0.5, 14-day Commerce Trial + 15-day Creator Trial).
- Verifying the primary Zoho IAM email address (`b.ruthvik070502@gmail.com`) unlocks two trial-gated actions:
  1. Instant manual CDN cache flush via Zoho Commerce **Publish** (`code 12005` otherwise; uncached routes already serve the latest patched Header/Footer live).
  2. Re-enabling the saved Creator `On Success` Deluge workflow `Notify Admin On New RFQ` (`sendmail` from `zoho.adminuserid`).
