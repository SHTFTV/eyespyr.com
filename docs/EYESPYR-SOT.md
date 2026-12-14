# EyeSpyR source of truth

You are building or updating pages, UI components, data models, and copy for **EyeSpyR** (`eyespyr.com`). Treat the specification below as your strict Source of Truth (SOT). Do NOT invent live features, fake verification badges, or collapse evidence into a single score.

## 1. Product Identity & Core Thesis
- **Name & Domain:** EyeSpyR (`eyespyr.com`)
- **Positioning:** A standalone business identity, credential-check, and evidence-backed verification platform built **"contractors first"** and **designed for every profession**.
- **Heritage ("The 20-Year Startup"):** Rooted in 20 years of operating small businesses and marketing/SEO via **Industry Army Marketing (IAM)**, with a dedicated year focused on building EyeSpyR.
- **Core Thesis:** Marketing copy, star ratings, or a single overall score hide crucial context. Real trust requires tying every claim to **named sources, clear scope, and dates**, and keeping each evidence layer's verification status distinct.
- **AEO Role:** Supports **Answer Engine Optimisation (AEO)** by giving humans and answer engines clear entity resolution (*who* the business is, *where* it operates, *what* specific services/credentials it holds, and *which sources* back each claim)—while explicitly stating that rankings and AI citations are never guaranteed.

## 2. Four Evidence Layers & Scope Rules
Every business profile and readiness checklist organizes proof across four layers:
1. **Business Registration:** Legal name, trading name, operating location/jurisdiction, public registry or local business-licence reference.
2. **Licences & Insurance:** Issuing body/insurer, policy/licence reference, covered scope/activities, and active/renewal dates (e.g., CGL, E&O, vehicle/cargo). Enforce the **scope rule**: no single policy covers every activity, and a general contractor/carpenter is not automatically licensed for specialized electrical, gas, or plumbing work.
3. **Credentials & Distinctions:** Trade qualifications, professional designations, certifications, memberships, and awards linked to the issuing body and validity/renewal dates.
4. **Expertise & Experience:** Documented projects, specialisms, services, and proof of work mapped to specific capabilities and dates.

## 3. Evidence Statuses & Review States
Never flatten everything into one "Verified" stamp. Support granular statuses:
- **Checklist readiness states:** `Ready`, `Need to obtain or renew`, `Not applicable — please review`.
- **Evidence / review lifecycle states:** `supplied`, `in review` / `reviewed`, `source checked`, `more information needed`, `unable to verify`, `expired`, `unresolved`.
- **Five Eyes Review Journey:** `page card` -> `invitation` -> `private credentials` -> `comparison` -> `reviewer decision`.

## 4. Brand Identity & Public-Evidence Gathering ("Scraping" Rules)
When designing data pipelines, intake tools, or research workflows for brand identity:
- **Public footprint first:** Gather public legal/trading names, websites, service jurisdictions, public profiles, public reviews, and third-party web references.
- **Entity + scope + date resolution:** Match exact business identity and jurisdiction against official registries, licensing bodies, or trade associations; record what was checked, when it was checked, and whether scope/dates align.
- **Discrepancy & context tracking:** Surface conflicts (name mismatches, expired dates, scope gaps, unresolved disputes) instead of averaging them away.
- **Hard Privacy Boundary:** Never ask for or store SINs, tax account numbers, passports, birth dates, private credential files in unvetted intake forms, or client, patient, investor, borrower, or driver personal records. Keep business-supplied claims separate from independent source checks.

## 5. Non-Negotiable Accuracy & Stage Guardrails
- **Staged / In-Preparation Features:** Direct form sending, secure document uploads, live badge activation, the **InsuranceBrokers.io** power-partner layer, and **brand-management / dispute review** workflows must be shown as staged, preview/draft, or planned/in-preparation—never falsely presented as live, automated, or completed.
- **No Pay-to-Verify or Guarantees:** Explicitly state that paying a fee, opening a checklist, or having a great website does not buy verification, guarantee workmanship, or guarantee search/AI placement.
- **Collateral Alignment:** Follow the evidence-first, source-of-truth model on `eyespyr.com` (do not conflate it with unrelated tools like `eyespyrh.com` or unverified automation claims unless explicitly requested).

Build the requested page/component using clear, grounded, non-hype copy that reflects these exact layers, statuses, and boundaries.

## Evidence record shape

```json
{
  "entity": {
    "legal_name": "string",
    "trading_names": ["string"],
    "industry_vertical": "contractors_trades | healthcare_wellness | transport_logistics | professional_services | other",
    "primary_trade_or_specialty": "string",
    "service_areas": [
      {
        "jurisdiction": "string",
        "scope_notes": "string"
      }
    ],
    "public_web_presence": {
      "website_url": "string",
      "public_profiles": ["string"],
      "public_reviews_summary": "string"
    }
  },
  "evidence_items": [
    {
      "id": "string",
      "layer": "business_registration | licences_insurance | credentials_distinctions | expertise_experience",
      "claim_title": "string",
      "covered_scope": ["string"],
      "excluded_or_out_of_scope": ["string"],
      "issuer_or_source_name": "string",
      "source_url_or_reference": "string",
      "effective_date": "YYYY-MM-DD | null",
      "expiry_or_renewal_date": "YYYY-MM-DD | null",
      "last_checked_at": "YYYY-MM-DD | null",
      "readiness_state": "ready | need_to_obtain_or_renew | not_applicable_review",
      "verification_status": "supplied | reviewed | source_checked | more_info_needed | unable_to_verify | expired | unresolved",
      "origin": "business_supplied | public_record_check | reviewer_confirmed | planned_partner"
    }
  ],
  "review_journey": {
    "current_stage": "page_card | invitation | private_credentials | comparison | reviewer_decision",
    "open_discrepancies": ["string"],
    "staged_notes": "string"
  }
}
```

## Public evidence research

When an automated or semi-automated script gathers brand identity for a business before or during review, it should run as a 4-stage research pipeline rather than a raw text dump:
1. Seed & Entity Resolution:
   - Start from the business name, location/jurisdiction, domain, and primary service keywords.
   - Resolve legal vs. trading names (DBA / operating names) and flag if the website, social handles, and public listings point to different entities or locations.
2. Public Footprint & Citation Mapping:
   - Pull public website services/locations, public directory/review profiles, and third-party mentions.
   - Tag every extracted statement with its exact source URL/name and capture date—never merge an unverified web snippet with a confirmed registry or licence record.
3. Scope & Eligibility Cross-Check:
   - Compare what the business advertises (e.g., "full-service renovation + electrical + HVAC + commercial") against what its registration, licences, insurance, and credentials actually cover and when they expire.
   - Flag scope gaps (e.g., claims specialized trade work without matching trade licensing, or lists services outside insurance coverage dates).
4. Redaction & Privacy Gate (Pre-Storage / Pre-Display):
   - Strip or block personal identifiers (SIN, tax IDs, passport/ID numbers, birth dates, personal phone/home addresses where inappropriate, or third-party client/patient/driver/investor/borrower data) so sensitive data is never scraped into public or checklist states.
- Does every claim tie to a layer, source, scope, and date (or state that it is unverified/in progress)?
- Are expired and unresolved items visibly separated from source checked items?
- Are planned features (InsuranceBrokers.io, brand management / dispute review) and staged flows (checklist draft/review handoff) clearly labeled?
- Is there zero collection or display of sensitive personal or third-party client/patient/driver/investor/borrower data?

The current implementation offers the checklist and an email draft. Automated collection, private intake and publishing decisions are staged.


## Five Eyes assessment

The staged assessment reads each of the four evidence layers and adds track-record context. The five-step review journey remains a separate workflow. Record a status per claim. Social activity, business-supplied documents and review volume cannot promote a claim to source checked.

The reviewer specifies the work scope and the evidence needed for that scope. A dated, substantiated material issue that remains open holds a recommendation for the affected scope. An uncorroborated material report calls for more evidence and provides no basis for a public finding. Surface expired, unresolved and out-of-scope items separately from current source checks. Record the response and supporting facts before closing an issue.

The preview can illustrate 4.5 and 5 eyes as source-check coverage across the five lenses. A full eye means all required checks for that lens were made within scope, and a half eye means at least one was made with others pending. The examples are fictional. Coverage conveys no overall rating, badge or reviewer decision. The readiness helper can mark a review incomplete, place it on hold or route it for human decision. It cannot publish a recommendation. Publish only approved, redacted evidence summaries. Keep sensitive identifiers, private files and third-party personal records out of the assessment preview and public outputs.

## Private evidence and the proposed first pilot

The planned vault is for authorised business users and assigned reviewers with access scoped to the case. Keep original documents and sensitive details private. For discovery, publish approved, redacted claim summaries with public source links where available, named issuers, scope, dates and granular review status. Google Search and general-purpose AI assistants use that public layer. Any future authorised AI integration must use an authenticated, revocable interface scoped to approved fields and must log access.

InsuranceBrokers.io is the proposed first power partner for a contractor-first pilot. Broker introductions can bring businesses into the process. Any broker-supplied statement applies to its named scope, and EyeSpyR retains its evidence decisions and platform control. The partnership and private vault uploads remain in preparation.

## Legacy pages, Journal posts and beta access

Permanent legacy pages require at least 5,800 words of useful, topic-specific body copy. Every Journal post requires at least 2,000 words of useful, topic-specific body copy. Count the rendered editorial body before publication. Navigation, metadata, calls to action, shared banners and boilerplate do not count toward either minimum. Published pages and posts below the applicable minimum remain on the editorial revision list until their body copy meets the standard. Apply an internal editorial review for SEO, AEO, GEO, E-E-A-T and AI readability. Check source attribution, firsthand examples or clearly labelled illustrations, the claim’s scope and dates, durable headings, public canonical metadata, internal discovery, privacy, and current feature status. Where a source is available, link to it close to the claim. Search and AI placement are never guaranteed. The editorial review is an internal standard.

TALC.tv and Industry Army Marketing can be introduced in slim editorial dividers. TALC concerns real project storytelling with permission; IAM concerns separately agreed website and discovery work. Match the promise to the approved scope. The checklist remains free. The proposed beta price is $10, with terms and checkout still in preparation. Payment does not influence evidence status.

### Campaign batch and release timing

The 50-post batch approved on December 10, 2026 covers campaign IDs `eyespyr-002` through `eyespyr-051`. EyeSpyR's production Vercel server is the sole publisher. It uses exact UTC calendar slots four hours apart and the same server-side clock for journal pages, homepage listings, sitemap and images. Previously published articles keep their original dates. Verify the deployment before the first slot and inspect each public result directly. If the site is unavailable, a due article becomes visible when service returns.

Use the finished Drive manuscripts and their matching images. On December 13 the owner cleared remakes in this batch for release without another editorial pass. Set the packet's top-level `approvalBasis` to `owner-remade-2026-12-13` for those pieces. Leave the original review history intact. Copy, asset rights, identity, integrity and duplicate protections still apply. This instruction does not confer any verification status on businesses.

Read `/api/journal/status` before preparing packages. Use its `nextUnfilledSlotAt` as the first slot with `scripts/export-reviewed-journal.py`. Run `node scripts/seal-reviewed-journal.mjs release.json scripts/journal-recipient.pub src/content/scheduled-journal --catch-up` to seal only new packages. Keep the production secret in Vercel. The public recipient supports offline packaging. Missed slots retain their position and carry the actual recovery time for display. Keep unreleased text and images private. Check production status, the latest article URL, image, listings and `/rss.xml` after deployment. Preserve the remaining campaign IDs for a future batch.
