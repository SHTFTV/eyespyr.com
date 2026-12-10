import { FiveEyesCoverage } from "./FiveEyesCoverage";
import { verificationStatuses, type EvidenceItem } from "@/lib/evidence-model";
import {
  assessReviewReadiness,
  assessmentOutcomes,
  fiveEyesDimensions,
  type TrackRecordFinding,
} from "@/lib/five-eyes-assessment";

const scope = "Example work scope";
const asOf = "2026-01-20";
const sample: EvidenceItem = {
  id: "example-licence",
  layer: "licences_insurance",
  claim_title: "Example licence",
  covered_scope: [scope],
  excluded_or_out_of_scope: [],
  issuer_or_source_name: "Example issuing body",
  source_url_or_reference: "Example record only",
  effective_date: "2025-01-01",
  expiry_or_renewal_date: "2026-12-31",
  last_checked_at: "2026-01-12",
  readiness_state: "ready",
  verification_status: "source_checked",
  origin: "public_record_check",
};
const hold: TrackRecordFinding = {
  source_name: "Example public record",
  source_url_or_reference: "Example reference only",
  observed_at: "2026-01-08",
  checked_at: "2026-01-12",
  scope: [scope],
  basis: "official_record",
  materiality: "material",
  status: "unresolved",
};
const examples = [
  {
    title: "Records were supplied",
    detail:
      "The issuer check is still pending. Public posts and submitted paperwork can guide the review.",
    item: {
      ...sample,
      verification_status: "supplied",
      origin: "business_supplied",
      last_checked_at: null,
    },
    findings: [],
  },
  {
    title: "One licence matched its source",
    detail:
      "The check applies to the named holder, specific work and recorded dates. A reviewer still has to decide what the evidence supports.",
    item: sample,
    findings: [],
  },
  {
    title: "An older licence has expired",
    detail:
      "Keep the dated record visible as expired and request current evidence before considering this work for a recommendation.",
    item: { ...sample, verification_status: "expired", expiry_or_renewal_date: "2025-12-31" },
    findings: [],
  },
  {
    title: "A material issue is still open",
    detail:
      "Even with a current licence for this work, an unresolved material finding supported by a named record holds a recommendation for that scope.",
    item: sample,
    findings: [hold],
  },
] satisfies { title: string; detail: string; item: EvidenceItem; findings: TrackRecordFinding[] }[];

const sourceExamples: Record<string, string> = {
  business_registration: "Government registries and municipal business records establish who the business is.",
  licences_insurance: "Municipal or trade licensing bodies and insurers can confirm the scope and dates of the work or coverage.",
  credentials_distinctions: "Professional regulators, trade bodies and training providers can confirm a named credential or distinction.",
  expertise_experience: "Dated projects, public social posts and outside references from clients, suppliers or other businesses can help establish who did what.",
  track_record: "Public reviews, independent third-party reports, official records and the business’s responses help put its track record in context.",
};

export function FiveEyesAssessment() {
  return (
    <section id="five-eyes-assessment" aria-labelledby="five-eyes-assessment-title">
      <div className="eye-review-band">
        <p className="eye-kicker">Assessment framework · preview</p>
        <h2 id="five-eyes-assessment-title">Five Eyes of Approval</h2>
        <p>
          Each of the four evidence layers keeps its own status. The fifth lens looks at track
          record and open issues. The assessment uses dated sources and applies to specific work,
          jurisdictions and time periods. The examples below show where each source fits.
        </p>
      </div>
      <div className="eye-info-grid">
        {fiveEyesDimensions.map(({ id, title, detail }) => (
          <article key={id}>
            <h3>{title}</h3>
            <p>{detail}</p>
            <p>{sourceExamples[id]}</p>
          </article>
        ))}
      </div>
      <div className="eye-review-band">
        <h2>How to read the eyes</h2>
        <p>
          A full eye means the required sources for that lens were checked for the stated work
          and jurisdiction. A half eye means at least one required source was checked and others
          are still pending. Open issues and reviewer decisions have their own statuses.
        </p>
        <div className="eye-info-grid">
          <article>
            <FiveEyesCoverage count={4.5} />
            <p>
              Four lenses have complete source checks. In Licences &amp; Insurance, the trade
              licence was checked with its issuer and the insurance scope still needs confirmation.
            </p>
          </article>
          <article>
            <FiveEyesCoverage count={5} />
            <p>
              All five lenses have complete source checks. A material unresolved finding can still
              place the review on hold.
            </p>
          </article>
        </div>
        <h3>Great reviews with licensing still unchecked</h3>
        <p>
          A fictional contractor has consistently positive public reviews about communication and
          cleanup. Those reviews add track-record context. The reviewer has checked the insurance
          scope with the insurer, while any applicable municipal operating licence or provincial
          or state trade licence still needs a source check. The legal entity can be checked
          separately against its registration record.
        </p>
        <p>
          In this 4.5-eye example, Licences &amp; Insurance stays at a half eye while those checks
          are pending. If every required check in that lens is still pending, that eye stays
          empty. An unchecked licence leaves its status unknown.
        </p>
        <h3>When a credential may not apply</h3>
        <p>
          Take a fictional home-based soap maker who sells at festivals. A market vendor
          listing, dated social posts and customer reviews can help show where they sold,
          what they made and how long they have been operating.
        </p>
        <p>
          If a trade credential appears irrelevant, mark it <strong>Not applicable — please
          review</strong> and record why. Check any applicable business, market and product
          requirements separately. Social proof stays with experience and track record, and
          an inapplicable item is separate from a pending check. For contractors and other
          regulated work, keep the relevant licence and coverage checks in view.
        </p>
        <h3>Eye spy a pin. Who checked the paperwork?</h3>
        <p>
          A business can appear on Google Maps without showing Google a business licence.
          For video verification, Google can accept an invoice or utility bill as
          evidence that someone represents the business. EyeSpyR’s review framework records
          trade licences and insurance separately, with the issuer, covered work and dates.
          {" "}<a href="https://support.google.com/business/answer/14271705?hl=en">Google’s video verification requirements</a>
        </p>
      </div>
      <div className="eye-review-band">
        <h2>How the same claim can read at different stages</h2>
        <p>
          These fictional examples illustrate the rules. Only an authorised reviewer can make a
          scoped decision and approve a redacted public summary.
        </p>
      </div>
      <div className="eye-info-grid">
        {examples.map(({ title, detail, item, findings }) => {
          const outcome = assessReviewReadiness({
            evidence: [item],
            requiredEvidenceIds: [item.id],
            findings,
            scope,
            asOf,
          });
          return (
            <article key={title}>
              <h3>{title}</h3>
              <p>
                <strong>{verificationStatuses[item.verification_status]}</strong> ·{" "}
                {assessmentOutcomes[outcome]}
              </p>
              <p>{detail}</p>
            </article>
          );
        })}
      </div>
      <div className="eye-review-band">
        <h2>How open issues are handled</h2>
        <p>
          A complaint or review can lead to follow-up. A material open issue corroborated by a dated
          source holds any recommendation for the affected scope. The reviewer considers the
          business’s response and records what remains unresolved. Personal records and unapproved
          allegations stay out of public summaries.
        </p>
        <p>
          Live badges, automated monitoring and dispute handling remain in preparation. Payment
          cannot buy verification or favourable standing and cannot guarantee workmanship, search
          rankings or AI citations.
        </p>
      </div>
    </section>
  );
}
