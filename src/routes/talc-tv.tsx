import { createFileRoute, Link } from "@tanstack/react-router";
import { evidenceHead } from "@/components/EvidencePage";
import { SiteLayout } from "@/components/SiteLayout";

const title = "TALC.tv and the EyeSpyR beta";
const description =
  "Learn how real project photos, clips and notes can support an EyeSpyR review and a separately approved Industry Army Marketing plan.";

export const Route = createFileRoute("/talc-tv")({
  head: () => evidenceHead("/talc-tv", title, description),
  component: TalcHandoff,
});

function TalcHandoff() {
  return (
    <SiteLayout>
      <section className="eye-page-hero">
        <div>
          <p className="eye-kicker">TALC.tv · Selective beta</p>
          <h1>{title}</h1>
          <p>
            Start with one real project. Your own photos, clips and notes help show what your
            company did, which part it handled and when the work happened.
          </p>
          <div className="eye-actions">
            <a href="https://talc.tv/submit?purpose=beta">See the TALC beta project request</a>
            <Link to="/beta-interest">Ask about EyeSpyR’s beta</Link>
          </div>
        </div>
        <aside className="eye-flow-status">
          <h2>Permission comes before publication</h2>
          <p>
            Share a public example that your business has permission to use. The team reviews
            interest and scope manually. Any editing, public profile change or social placement
            requires a separate decision and approval.
          </p>
        </aside>
      </section>
      <section className="eye-page-body">
        <div className="eye-info-grid">
          <article>
            <h2>EyeSpyR checks the business context</h2>
            <p>A reviewer can compare the company’s named public profiles and evidence with the exact claims proposed for a project story.</p>
          </article>
          <article>
            <h2>TALC starts with the original material</h2>
            <p>The business supplies its own photos or clips and explains the scope shown, its contribution and who can approve use.</p>
          </article>
          <article>
            <h2>IAM plans where approved work can be found</h2>
            <p>IAM can propose social content and site updates that support search, answers and generative discovery, including LLM-based tools. Channels, timing and scope are agreed separately.</p>
            <a href="https://www.industryarmymarketing.com/eyespyr">Read about EyeSpyR and IAM</a>
          </article>
        </div>
      </section>
    </SiteLayout>
  );
}
