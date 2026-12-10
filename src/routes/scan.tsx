import { createFileRoute } from "@tanstack/react-router";
import { EvidencePage, evidenceHead } from "@/components/EvidencePage";

const title = "Start with the business. Follow the source.";
const description =
  "A public-evidence checklist for matching business identity, jurisdiction, work scope and dates.";

export const Route = createFileRoute("/scan")({
  head: () => evidenceHead("/scan", title, description),
  component: Page,
});

function Page() {
  return (
    <EvidencePage
      eyebrow="Public evidence research"
      title={title}
      intro="Use the checklist to prepare a source-led review. Automated social collection and registry verification are in preparation."
      cards={[
        [
          "1. Resolve the business identity",
          "Start with legal and trading names, operating jurisdiction, website and three service keywords. Record mismatches between the business site, official records and public profiles.",
        ],
        [
          "2. Map the public footprint",
          "Use public business listings, portfolio pages, business social accounts, review summaries and third-party project references. Record the named source, exact link and capture date for each claim, and retain whether the business supplied it.",
        ],
        [
          "3. Check scope and dates",
          "Match registration, licence, insurance and qualifications to the exact holder and jurisdiction. Ask which activities and dates the source covers. A social post can lead to project proof. It does not establish insurance, licensing or a confirmed client relationship.",
        ],
        [
          "4. Redact before keeping or displaying",
          "Exclude SINs, tax account numbers, passports, birth dates, financial records, private credentials and personal records about clients, patients, investors, borrowers or drivers. Keep licence, coverage and project disagreements visible as unresolved.",
        ],
      ]}
    >
      <section className="eye-review-band">
        <h2>Publish what the source supports.</h2>
        <p>
          A project example can record the work, date and approved evidence. An independent
          counterparty or public project record may corroborate it. Keep the original private and
          publish only the approved, redacted summary.
        </p>
        <p>
          Clear identity, services, scope, dates and links support Answer Engine Optimisation (AEO).
          Search rankings and AI citations are never guaranteed.
        </p>
      </section>
    </EvidencePage>
  );
}
