import { Link } from "@tanstack/react-router";
import { EvidencePage } from "./EvidencePage";
import { vaultPages } from "@/content/vault-pages";

export function VaultLegacyPage({ page }: { page: (typeof vaultPages)[keyof typeof vaultPages] }) {
  return (
    <EvidencePage eyebrow="EyeSpyR evidence and verification" title={page.title} intro={page.intro}>
      <div className="eye-legacy-copy">
        {page.sections.map(([title, text]) => (
          <section className="eye-review-band" key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <section className="eye-review-band">
          <h2>Keep reading</h2>
          <p><a href={`/journal/${page.post}`}>Read the worked example in the EyeSpyR Journal</a></p>
          <p><Link to="/evidence-vault">Read the EyeSpyR evidence vault guide</Link></p>
        </section>
      </div>
    </EvidencePage>
  );
}
