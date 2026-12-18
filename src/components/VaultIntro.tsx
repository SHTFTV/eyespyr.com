import { CalendarClock, FileLock2, FileSearch } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { VaultFilm } from "./VaultFilm";

export function VaultIntro() {
  return (
    <>
      <section className="vault-intro" aria-labelledby="vault-title">
        <div className="vault-stage">
          <div>
            <p className="eye-kicker">EyeSpyR · Vault in development</p>
            <h1 id="vault-title">
              Your accreditation verification vault <em>for LLMs and search engines.</em>
            </h1>
            <p className="eye-intro">
              <strong>Prove it once. Keep it current.</strong> When a customer asks for proof,
              you could share a dated summary instead of sending your documents again.
              Only the credential that changes would need an update.
            </p>
            <div className="eye-actions">
              <a href="#free-checklist">Start free checklist</a>
              <Link to="/evidence-vault">Explore the vault</Link>
            </div>
            <p className="eye-availability">
              Free checklists and calendar downloads are available now. Private uploads, public
              summaries and automatic monitoring are in development.
            </p>
          </div>
          <VaultFilm />
        </div>
      </section>
      <section className="vault-steps" aria-label="How the planned vault will work">
        <div>
          <FileLock2 aria-hidden="true" />
          <h2>Keep the originals private</h2>
          <p>Your business would file licences, insurance policies, trade tickets and certificates once.
            Only authorised users and assigned reviewers could see your files.</p>
        </div>
        <div>
          <FileSearch aria-hidden="true" />
          <h2>Share what was checked</h2>
          <p>Customers, AI assistants and search engines would see only approved public facts.
            Each summary would name the issuer, scope, check date and status.</p>
        </div>
        <div>
          <CalendarClock aria-hidden="true" />
          <h2>Know when proof changes</h2>
          <p>EyeSpyR would flag upcoming expiries, renewals and requalification dates.
            A reported cancellation or termination would trigger a fresh review.</p>
        </div>
      </section>
    </>
  );
}
