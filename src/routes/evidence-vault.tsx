import { PartnerBanners } from "@/components/PartnerBanners";
import { Fragment } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { EvidencePage, evidenceHead } from "@/components/EvidencePage";
import guide from "@/content/evidence-vault.txt?raw";
import { vaultPages } from "@/content/vault-pages";
import { vaultJournalPosts } from "@/content/vault-journal";

const title = "The EyeSpyR evidence vault";
const description = "How a private credential record and approved public summaries can help businesses become a reliable source for customers, SEO, answer engines and AI.";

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
    <EvidencePage eyebrow="The golden key to the trust layer" title={title} intro={description} banners={false}>
      <div className="eye-legacy-copy">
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
