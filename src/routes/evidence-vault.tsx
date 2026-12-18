import { VaultFilm } from "@/components/VaultFilm";
import { PartnerBanners } from "@/components/PartnerBanners";
import { Fragment } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { EvidencePage, evidenceHead } from "@/components/EvidencePage";
import guide from "@/content/evidence-vault.txt?raw";
import { vaultPages } from "@/content/vault-pages";
import { vaultJournalPosts } from "@/content/vault-journal";

const title = "Your accreditation verification vault for LLMs and search engines";
const description = "Keep a credential on file once. Share an approved summary while it’s current. Update the record when the issuer, scope or dates change. Private uploads and automated monitoring are in development.";

const references: Record<string, { label: string; url: string }[]> = {
  "decide-what-can-cross-the-privacy-boundary": [
    { label: "Google Search technical requirements", url: "https://developers.google.com/search/docs/essentials/technical" },
  ],
  "geo-and-llms-work-with-sources-they-can-retrieve": [
    { label: "Google’s generative search guidance", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
    { label: "Aggarwal et al. on generative engine optimisation", url: "https://arxiv.org/abs/2311.09735" },
  ],
  "e-e-a-t-lives-in-the-work-and-how-you-describe-it": [
    { label: "Google’s people-first content guidance", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
  ],
};

const chapters = guide.trim().slice(2).split(/\n# /).map((chapter) => {
  const lineEnd = chapter.indexOf("\n");
  const heading = chapter.slice(0, lineEnd);
  const body = chapter.slice(lineEnd + 1).trim().split(/\n\n/);
  const id = heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
  return { heading, id, body };
});

export const Route = createFileRoute("/evidence-vault")({
  head: () => evidenceHead("/evidence-vault", title, description),
  component: VaultGuide,
});

function VaultGuide() {
  return (
    <EvidencePage media={<VaultFilm />} eyebrow="The EyeSpyR evidence vault · In development" title={title} intro={description} banners={false}>
      <div className="eye-legacy-copy">
        <section className="eye-review-band">
          <h2>When the dates change</h2>
          <p>A contractor renews an insurance policy in June and a trade certificate in October. The planned vault would keep those dates separate. Replacing the June policy would leave the October certificate in place.</p>
          <p>Monitoring would flag upcoming expiries and requalification dates. A reported cancellation or termination would also trigger review. A new document would stay pending until a reviewer checks it against the issuer’s record.</p>
          <p>Only approved public details could appear in a search result or an answer from a large language model (LLM). Private files stay out of that summary. No search ranking or AI citation is guaranteed.</p>
          <Link to="/verify-business">Build a checklist and download a calendar event</Link>
        </section>
        <nav className="eye-review-band" aria-label="Vault guide chapters">
          <h2>In this guide</h2>
          <ul className="eye-legacy-index">
            {chapters.map(({ heading, id }) => <li key={id}><a href={`#${id}`}>{heading}</a></li>)}
          </ul>
        </nav>
        {chapters.map(({ heading, id, body }) => (
          <Fragment key={id}>
          {id === "seo-starts-with-a-consistent-identity" && <PartnerBanners />}
          <section className="eye-review-band" id={id}>
            <h2>{heading}</h2>
            {body.map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}
            {references[id]?.map(({ label, url }) => <p key={url}><a href={url}>{label}</a></p>)}
          </section>
          </Fragment>
        ))}
        <section className="eye-review-band">
          <h2>See how it applies to your business</h2>
          <ul>{Object.values(vaultPages).map((page) => <li key={page.path}><Link to={page.path}>{page.title}</Link></li>)}</ul>
          <h3>Vault guides in the Journal</h3>
          <ul>{vaultJournalPosts.map((post) => <li key={post.slug}><a href={`/journal/${post.slug}`}>{post.title}</a></li>)}</ul>
        </section>
        <p><Link to="/beta-interest">Ask about the EyeSpyR beta</Link></p>
      </div>
    </EvidencePage>
  );
}
