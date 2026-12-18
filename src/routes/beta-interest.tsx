import { createFileRoute, Link } from "@tanstack/react-router";
import { evidenceHead } from "@/components/EvidencePage";
import { SiteLayout } from "@/components/SiteLayout";

const title = "Ask about the EyeSpyR vault beta";
const description =
  "Introduce a real business and share one example of recent work for manual review. EyeSpyR is inviting a small group of businesses to discuss the beta.";
const email = "partnerships@industryarmymarketing.com";
const emailBody = [
  "Hello EyeSpyR,",
  "",
  "Business name and industry:",
  "Your role at the company:",
  "Public website and official social profile links:",
  "Why this beta would be a good fit:",
  "One or two business claims with public sources that support them:",
  "One recent, shareable example of our work (link, approximate date, and what we did):",
  "",
  "I’m authorized to share these links on behalf of the business.",
].join("\n");
const enquiryLink = `mailto:${email}?subject=${encodeURIComponent("EyeSpyR beta interest")}&body=${encodeURIComponent(emailBody)}`;

export const Route = createFileRoute("/beta-interest")({
  head: () => evidenceHead("/beta-interest", title, description),
  component: BetaInterest,
});

function BetaInterest() {
  return (
    <SiteLayout>
      <section className="eye-page-hero">
        <div>
          <p className="eye-kicker">Selective beta · Manual review</p>
          <h1>{title}</h1>
          <p>
            Which credential do customers keep asking for? We’re building a vault to keep it on file and flag when it needs another check.
            Tell us about your company and share one example that you have permission to discuss.
          </p>
          <div className="eye-actions">
            <a href={enquiryLink}>Open a beta enquiry email</a>
          </div>
        </div>
        <div className="eye-flow-status">
          <h2>What to include</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Your business name, industry and role.</li>
            <li>Your website and the official social profiles you use.</li>
            <li>Why this beta would be useful to your business.</li>
            <li>One or two business claims and the public sources that support them.</li>
            <li>One recent project or example of real work you have permission to share. Include the approximate date and your role.</li>
          </ul>
          <p className="mt-4">
            The link opens a draft in your email app. Add public links and keep passwords,
            identification, credential files and private client information out of the email.
          </p>
        </div>
      </section>
      <section className="eye-page-body">
        <aside className="eye-flow-status">
          <h2>How interest is reviewed</h2>
          <p>
            The team reads enquiries manually. If there is a fit, someone will follow up to discuss
            scope and permission. Access, document uploads and credential approval are invitation-only
            and remain closed through this page. Enquiries and attachments are kept out of public profiles.
          </p>
        </aside>
        <section className="eye-review-band">
          <p className="eye-kicker">Who does what</p>
          <h2>Start with the business and its work</h2>
        </section>
        <div className="eye-info-grid">
          <article>
            <h3>EyeSpyR</h3>
            <p>Organises a business’s public identity, claims and supporting sources so a reviewer can check what the evidence supports.</p>
          </article>
          <article>
            <h3>TALC.tv</h3>
            <p>Starts with real project photos, clips and notes from the business, with permission to consider how they could be used.</p>
            <a href="https://talc.tv/submit?purpose=beta">See the TALC beta project request</a>
          </article>
          <article>
            <h3>Industry Army Marketing</h3>
            <p>Plans approved social content, SEO, answer engine optimisation and generative search visibility, including how LLM-based tools may discover and interpret a business.</p>
            <a href="https://www.industryarmymarketing.com/eyespyr">See IAM’s EyeSpyR overview</a>
          </article>
        </div>
        <div className="eye-page-next">
          <Link to="/journal/$slug" params={{ slug: "check-business-social-profiles-project-evidence" }}>
            Read the business and project evidence guide
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
