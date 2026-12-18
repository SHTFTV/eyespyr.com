import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, FileLock2, SearchCheck } from "lucide-react";
import { CredentialReminder } from "@/components/CredentialReminder";
import { evidenceHead } from "@/components/EvidencePage";
import { SiteLayout } from "@/components/SiteLayout";
import { VaultFilm, vaultFilmUrl, vaultPoster } from "@/components/VaultFilm";
import { vaultPages } from "@/content/vault-pages";
import guide from "@/content/broker-guide.txt?raw";
import guideCss from "@/components/broker-guide.css?url";

const page = vaultPages.insurance;
const site = "https://www.eyespyr.com";
const checklist = "/verify-business?industry=insurance-services#free-checklist";
const feature = "https://insurancebrokers.io/blog/eyespyr-insurance-broker-credential-vault/";
const parts = [
  ["proof", "What E&O evidence shows"],
  ["identity", "Firm, person and activity"],
  ["certificate", "Reading a certificate"],
  ["registers", "Eight market registers"],
  ["requests", "Contractor requests"],
  ["summary", "Public and private details"],
  ["corrections", "Correcting a record"],
  ["dates", "Effective and expiry dates"],
  ["calendar", "Set a review reminder"],
  ["changes", "Cancellations and changes"],
  ["status", "Review status"],
  ["search", "AI and search engines"],
] as const;

const chapters = guide.trim().slice(2).split(/\n# /).map((section, index) => {
  const [title, ...blocks] = section.split(/\n\n+/);
  const [id, label] = parts[index];
  return { title, blocks, id, label };
});

const markets = [
  ["United States", "NAIC", "Choose the state or jurisdiction under Find an Insurance Agent. Record the state alongside the result.", "https://content.naic.org/state-insurance-departments"],
  ["United Kingdom", "FCA", "Check firm permissions for the service offered and compare the official contact details with the ones you received.", "https://www.fca.org.uk/consumers/how-check-firm-individual-authorised"],
  ["European Union", "EIOPA", "Find the relevant national register. Ask the authority how to check a cross-border activity.", "https://www.eiopa.europa.eu/tools-and-data/registers-lists-and-databases/register-insurance-intermediaries_en"],
  ["Australia", "ASIC", "Check the role stated in the proposal. The registers include AFS licensees and authorised representatives.", "https://www.asic.gov.au/online-services/search-asic-registers/professional-registers-search"],
  ["Singapore", "MAS", "Look up the institution or activity. Compare the listed licence type or status with the service described.", "https://eservices.mas.gov.sg/fid/"],
  ["South Africa", "FSCA", "Use the provider’s FSP number or part of its name. Confirm the firm’s identity if several names match.", "https://www.fsca.co.za/fsb-search/"],
  ["Brazil", "SUSEP", "Follow the Portuguese lookup instructions to find a broker and obtain a certificate showing registration status.", "https://www.gov.br/pt-br/servicos/consultar-corretores-susep"],
  ["Canada", "CCIR", "Find the provincial or territorial contact and ask which intermediary register applies to your activity.", "https://www.ccir-ccrra.org/InfoforIndustry"],
] as const;

const references: Record<string, [string, string][]> = {
  "@terms": [
    ["Insurance Information Institute · Professional liability", "https://www.iii.org/article/do-i-need-professional-liability-insurance"],
    ["Association of British Insurers · Professional indemnity", "https://www.abi.org.uk/policy-and-guidance/insurance/business-insurance/liability-insurance/professional-indemnity-insurance"],
  ],
  "@washington": [["Washington State · WAC 284-30-355, sections 2, 3 and 7", "https://app.leg.wa.gov/Wac/default.aspx?cite=284-30-355"]],
  "@ireland": [["Central Bank of Ireland · Professional indemnity guidance, page 7 (PDF)", "https://www.centralbank.ie/docs/default-source/Regulation/industry-market-sectors/brokers-retail-intermediaries/guidance/pii-guidance-document.pdf#page=7"]],
  "@fcaDates": [["UK Financial Conduct Authority · Retroactive start dates in RMA-E", "https://www.fca.org.uk/firms/regdata/retail-mediation-activities-return/rma-e-professional-indemnity-insurance-faq"]],
  "@search": [
    ["Google Search Central · Generative search guidance", "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"],
    ["Google Search Central · Structured data policies", "https://developers.google.com/search/docs/appearance/structured-data/sd-policies"],
  ],
};

export const Route = createFileRoute("/insurance-brokers")({
  head: () => {
    const head = evidenceHead(page.path, page.title, page.intro);
    return {
      ...head,
      links: [...head.links, { rel: "stylesheet", href: guideCss }],
      meta: head.meta.map((tag) => ("content" in tag && tag.content === site + "/brand/eyespyr-banner.webp")
        ? { ...tag, content: site + vaultPoster } : tag),
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org", "@type": "WebPage", name: page.title,
          url: site + page.path, description: page.intro, inLanguage: "en",
          publisher: { "@id": "https://industryarmymarketing.com/#organization" },
          hasPart: chapters.map(({ title, id }) => ({ "@type": "WebPageElement", name: title, url: site + page.path + "#" + id })),
          video: {
            "@type": "VideoObject", name: "EyeSpyR accreditation vault preview",
            description: "AI-generated concept film showing private records and a public summary. The vault is in development.",
            thumbnailUrl: site + vaultPoster, contentUrl: site + vaultFilmUrl,
            uploadDate: "2026-12-17", duration: "PT10S",
          },
        }),
      }],
    };
  },
  component: () => <SiteLayout><BrokerGuide /></SiteLayout>,
});

function GuideBlock({ block }: { block: string }) {
  if (block === "@markets") return (
    <div className="broker-directory">
      <ul>{markets.map(([country, name, description, href]) => (
        <li key={country}><a href={href}>{country} · {name} ↗</a><p>{description}</p></li>
      ))}</ul>
      <p>Official starting points reviewed 17 December 2026. Check current details with the authority.</p>
    </div>
  );
  if (block === "@reminder") return (
    <div className="broker-reminder" id="reminder">
      <h3>Plan your E&amp;O review</h3>
      <p>Use a date from your own records. Open the calendar file and set your alert there. No document or account needed.</p>
      <CredentialReminder title="E&O or professional indemnity insurance" />
    </div>
  );
  if (references[block]) return (
    <div className="broker-sources">{references[block].map(([name, href]) =>
      <a key={href} href={href}>{name} ↗</a>)}</div>
  );
  if (block.startsWith("## ")) return <h3>{block.slice(3)}</h3>;
  if (block.startsWith("“") && block.endsWith("”")) return <blockquote>{block}</blockquote>;
  return <p>{block}</p>;
}

function BrokerGuide() {
  return (
    <article className="broker-guide">
      <section className="vault-intro" aria-labelledby="broker-title">
        <div className="vault-stage">
          <div>
            <p className="eye-kicker">Insurance brokers · International guide</p>
            <h1 id="broker-title">Broker credentials, <em>E&amp;O and professional indemnity.</em></h1>
            <p className="eye-intro">When a client asks for proof, which records can you reuse?
              EyeSpyR is building an accreditation verification vault for LLMs and search engines.
              Keep the originals private and share a dated summary of what was checked.</p>
            <div className="eye-actions">
              <a href={checklist}>Start broker checklist</a>
              <a href="#registers">Find a regulator</a>
            </div>
            <p className="eye-availability">Free checklists and calendar downloads are available now.
              Secure uploads, public summaries and automatic monitoring are in development.</p>
          </div>
          <VaultFilm />
        </div>
      </section>
      <div className="broker-wrap">
        <div className="broker-shortcuts">
          <a href="#summary"><FileLock2 aria-hidden="true" />What stays private?</a>
          <a href="#reminder"><CalendarDays aria-hidden="true" />Plan a renewal review</a>
          <a href="#search"><SearchCheck aria-hidden="true" />What can AI read?</a>
        </div>
        <div className="broker-columns">
          <nav id="chapters" aria-label="Broker guide chapters">
            <p className="eye-kicker">In this guide</p>
            <ol>{chapters.map(({ id, label }, i) => (
              <li key={id}><a href={`#${id}`}><span>{String(i + 1).padStart(2, "0")}</span>{label}</a></li>
            ))}</ol>
            <a href={feature}>Read the InsuranceBrokers.io case study ↗</a>
          </nav>
          <div className="broker-body">
            {chapters.map(({ title, blocks, id }, i) => (
              <section key={id} id={id} aria-labelledby={id + "-title"}>
                <span className="eye-kicker">Chapter {String(i + 1).padStart(2, "0")}</span>
                <h2 id={id + "-title"}>{title}</h2>
                {blocks.map((block, j) => <GuideBlock key={j} block={block} />)}
                <a className="broker-top" href="#chapters">Back to chapters ↑</a>
              </section>
            ))}
            <section className="broker-more">
              <h2>Take the next step</h2>
              <p>Use public business details only. Keep policy files, private identifiers and client information out of enquiries.</p>
              <div className="eye-actions"><a href={checklist}>Build a free broker checklist</a></div>
              <p><a href={feature}>How a brokerage can answer a cross-border request for proof ↗</a><br />
                InsuranceBrokers.io and EyeSpyR are both part of Industry Army Marketing. The proposed broker pilot is in preparation.</p>
              <p><a href={`/journal/${page.post}`}>What a broker can contribute to a contractor’s evidence record</a></p>
              <p><Link to="/evidence-vault">Explore the accreditation vault</Link></p>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
