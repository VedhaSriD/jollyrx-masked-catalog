# AI Usage & Engineering Validation Write-Up

*(~260 words — synthesized directly from `docs/BUILD_LOG.md`)*

To deliver the JollyRx masked-catalog prototype in 48 hours with zero prior Zoho experience, I used **Antigravity** as a pair-programmer alongside its browser automation agent, structured through a five-phase gated Master Prompt combining Zoho Creator/Commerce architecture with a warm-beige and olive luxury editorial UI system.

Rather than trusting AI-generated Zoho syntax blindly, every integration step was validated against **official Zoho documentation** first: Zoho Creator Help (`No Duplicate Values`, Deluge `On Validate` vs. `On Success`, OAuth `Connections` + `invokeurl`, and `form-embed` URL prefilling), Zoho Commerce Help (`Header and Footer Code`, custom fields, and storefront preferences), and the Zoho Commerce REST API docs (`X-com-zoho-store-organizationid` and `ZohoCommerce.items.*` scopes).

Several real platform issues surfaced during live testing and were debugged systematically:
1. **Creator Lookup Prefill & CORS:** Official docs showed Creator REST/Custom APIs block cross-origin browser `fetch()` calls, and URL-prefilling a Lookup field requires an 18-digit Record ID. We solved both cleanly using a published `RFQ_Inquiry` iframe passing `?Node_ID_Code=NODE-XX-00`, hiding internal fields `On Load`, and resolving the `Plant_Vault` Lookup server-side in `On Validate`.
2. **Aura Theme DOM Mismatches:** Visual inspection revealed Aura wraps `<app-header>`/`<app-footer>` inside `<section>` elements and uses a fixed `#siteHeader` plus stretched card overlays. We patched our CSS/JS selectors against the live DOM and verified 0 visible retail elements and **0/17 confidential leaks** across HTML, `<meta>`, and `?format=json`.
3. **Unverified Trial Email:** Creator's `On Success` `sendmail` workflow threw a post-save warning on an unverified trial email; disabling it restored clean submissions while preserving the code for verified accounts.

**Next Steps for Production:** Add authenticated B2B buyer accounts with NDA e-signature gating before facility unmasking, immutable audit logs for every vault view/RFQ, rate limiting via a serverless proxy (Zoho Catalyst / Cloudflare Worker), verified sender domains for automated alerts, and CI-automated confidential leak scans.
