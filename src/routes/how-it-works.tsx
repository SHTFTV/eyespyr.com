import { createFileRoute, Link } from "@tanstack/react-router";
import { EvidenceBands } from "@/components/EvidenceBands";
import { EvidencePage, evidenceHead } from "@/components/EvidencePage";

const title = "Prove it once. Keep it current.";
const intro = "EyeSpyR is building an accreditation verification vault for LLMs and search engines. Keep one private record and share the facts a customer can check.";

export const Route = createFileRoute("/how-it-works")({
  head: () => evidenceHead("/how-it-works", title, intro),
  component: Page,
});

function Page() {
  return (
    <EvidencePage eyebrow="How EyeSpyR works" title={title} intro={intro} cards={[
      ["1. Build your checklist today", "Choose your industry, location and services. Mark the records you have and the ones you need to obtain or renew. You can download a calendar event for each deadline."],
      ["2. Keep one private record", "The planned vault would store each original once for authorised business users and assigned reviewers. Private uploads are not open yet. Leave documents out of your enquiry."],
      ["3. Share a checked summary", "A reviewer would compare each claim with its source. The approved public summary would show the issuer, work covered, check date and status. Customers and AI assistants would have no access to the underlying files."],
      ["4. Update what changes", "A policy can end before its printed expiry date. Planned monitoring would flag renewal and requalification dates and reopen a record when an issuer reports a cancellation or termination. A replacement needs its own check."],
    ]}>
      <section className="eye-review-band mt-8">
        <h2>What happens when insurance renews?</h2>
        <p>Suppose your client needs proof for a second job. If the first check still covers that work and date, you could share it again. If the policy has changed, only the replacement policy needs review. Your unrelated trade certificates stay on file.</p>
        <Link to="/evidence-vault">See the vault and its privacy rules</Link> · <Link to="/business-review">Explore the Five Eyes review</Link>
      </section>
      <EvidenceBands ids={["gather", "layers"]} />
    </EvidencePage>
  );
}
