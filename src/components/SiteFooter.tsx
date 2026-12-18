import { Link } from "@tanstack/react-router";
import { Wordmark } from "./EyeMark";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-[color:var(--surface)]/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-[1.4fr_1fr_1fr_1fr] sm:px-8">
        <div>
          <Link to="/" aria-label="EyeSpyR home"><Wordmark /></Link>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            EyeSpyR is building an accreditation verification vault for LLMs and search engines. Keep original records private and share only the approved facts.
          </p>
          <p className="mono-label mt-4">Prove it once. Keep it current.</p>
        </div>
        <FooterCol
          title="Platform"
          items={[
            { to: "/evidence-vault", label: "Accreditation Vault" },
            { to: "/how-it-works", label: "How It Works" },
            { to: "/transparency", label: "Evidence Standards" },
            { to: "/eyespyr", label: "Business Evidence" },
            { to: "/scan", label: "Registration Check" },
            
          ]}
        />
        <FooterCol
          title="Verify"
          items={[
            { to: "/verify-business", label: "For Businesses" },
            { to: "/upload-receipt", label: "Evidence & Corrections" },
            { to: "/network", label: "Industries" },
            { to: "/insurance-brokers", label: "Insurance brokers & E&O" },
            { to: "/pricing", label: "Access" },
          ]}
        />

        <FooterCol
          title="Legal"
          items={[
            { href: "mailto:legal@industryarmymarketing.com", label: "Contact Legal" },
            { href: "/IAM-Privacy-Policy.pdf", label: "Privacy" },
            { href: "/IAM-Terms-of-Service.pdf", label: "Terms" },
            { href: "/IAM-Legal-Notice.pdf", label: "Legal Notice" },
          ]}
        />
      </div>
      <div className="border-t border-border/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-8">
          <p className="mono-label">© 2026 Industry Army Marketing Inc.</p>
          <p className="mono-label">
            Tool status · <span className="text-[color:var(--acid)]">Checklists and calendar downloads available · vault in development</span>
          </p>
        </div>
      </div>
    <div data-iam-credit="true" style={{boxSizing:"border-box",width:"100%",gridColumn:"1 / -1",padding:"16px 24px",textAlign:"center",fontSize:"12px",lineHeight:1.5,color:"inherit"}}>Powered by <a rel="nofollow" href="https://www.industryarmymarketing.com/" style={{color:"inherit",textDecoration:"underline",textUnderlineOffset:"3px"}}>Industry Army Marketing</a></div></footer>
  );
}

type Item = { to?: string; href?: string; label: string; external?: boolean };
function FooterCol({ title, items }: { title: string; items: Item[] }) {
  return (
    <div>
      <p className="mono-label mb-3">{title}</p>
      <ul className="space-y-2 text-sm">
        {items.map((i) => (
          <li key={i.label}>
            {i.to ? (
              <Link to={i.to} className="text-muted-foreground hover:text-[color:var(--acid)]">
                {i.label}
              </Link>
            ) : (
              <a
                href={i.href}
                target={i.external ? "_blank" : undefined}
                rel={i.external ? "noreferrer" : undefined}
                className="text-muted-foreground hover:text-[color:var(--acid)]"
              >
                {i.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
