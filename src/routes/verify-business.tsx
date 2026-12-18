import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { VaultIntro } from "@/components/VaultIntro";
import { vaultPoster } from "@/components/VaultFilm";
import { CredentialReminder } from "@/components/CredentialReminder";
import {
  industries,
  industryGroups,
  credentialChecklist,
  type Industry,
  type Scope,
} from "@/lib/credential-checklist";
import {
  evidenceLayers,
  readinessStates,
  verificationStatuses,
  type EvidenceLayer,
} from "@/lib/evidence-model";
const SITE_URL = "https://www.eyespyr.com";
const OG_IMAGE = `${SITE_URL}${vaultPoster}`;
const TITLE = "Accreditation Verification Vault & Free Checklist — EyeSpyR";
const DESC =
  "Preview the EyeSpyR accreditation verification vault for LLMs and search engines. Build a free credential checklist and add renewal dates to your calendar.";
export const Route = createFileRoute("/verify-business")({
  validateSearch: (search: Record<string, unknown>): { industry?: "insurance-services" } =>
    search.industry === "insurance-services" ? { industry: "insurance-services" } : {},
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/verify-business` },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: "EyeSpyR accreditation vault concept on a laptop screen" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/verify-business` }],
  }),
  component: VerifyBusiness,
});

const inputClass =
  "mt-2 w-full rounded-md border border-border bg-background px-3 py-3 text-base text-foreground focus:outline-2 focus:outline-offset-2 focus:outline-[color:var(--acid)]";
const emptyScope: Scope = {
  workers: false,
  alcohol: false,
  drone: false,
  newHomes: false,
  regulated: false,
  dangerousGoods: false,
  usTransport: false,
  investments: false,
  insuranceAdvice: false,
  financialTitles: false,
};
const recipient = "partnerships@industryarmymarketing.com";
function VerifyBusiness() {
  const preset = Route.useSearch().industry;
  const [industry, setIndustry] = useState<Industry>(preset ?? "building");
  const [scope, setScope] = useState<Scope>(emptyScope);
  const [location, setLocation] = useState(preset ? "other" : "bc");
  const [draft, setDraft] = useState("");
  const checklist = credentialChecklist(industry, scope);
  const industryLabel = industries.find(([id]) => id === industry)?.[1];
  const layers = Object.entries(evidenceLayers) as [
    EvidenceLayer,
    (typeof evidenceLayers)[EvidenceLayer],
  ][];
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      "Hello EyeSpyR, I would like help preparing for business verification.",
      "",
      `Business: ${data.get("business")}`,
      `Contact: ${data.get("contact")}`,
      `Reply email: ${data.get("email")}`,
      `Industry: ${industryLabel}`,
      `Business description: ${data.get("description")}`,
      `Three keywords: ${[1, 2, 3].map((i) => data.get(`keyword${i}`)).join(", ")}`,
      `Service areas: ${data.get("serviceAreas")}`,
      `Service delivery: ${data.get("serviceMode")}`,
      `Business phone (optional): ${data.get("phone") || "Not provided"}`,
      `Commercial readiness review: ${data.get("commercial") || "Not requested"}`,
      `Additional information: ${data.get("notes") || "None"}`,
      `Services and operating jurisdictions: ${data.get("services")}`,
      `Location: ${data.get("city")}, ${location === "bc" ? "British Columbia, Canada" : data.get("region")}`,
      `Website / portfolio: ${data.get("website") || "Not provided"}`,
      "",
      "Checklist readiness:",
      ...layers.flatMap(([layer, detail]) => [
        detail.title,
        ...checklist
          .filter((item) => item.layer === layer)
          .map((item) => {
            const state = data.get(item.id) as keyof typeof readinessStates | "";
            return `- ${item.title}: ${readinessStates[state as keyof typeof readinessStates] ?? "Help me check"}`;
          }),
      ]),
      "",
      "This is an early-access enquiry, not a credential submission. No documents are attached.",
    ].join("\n");
    setDraft(body);
  }
  function toggle(key: keyof Scope) {
    setScope((current) => ({ ...current, [key]: !current[key] }));
    setDraft("");
  }
  return (
    <SiteLayout>
      <VaultIntro />
      <section id="free-checklist" aria-labelledby="checklist-title" className="mx-auto max-w-4xl px-5 pb-12 sm:px-8">
        <div className="mb-8 border-t border-border pt-9">
          <p className="eye-kicker">Free · Available now</p>
          <h2 id="checklist-title" tabIndex={-1} className="mt-3 mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Build your credential checklist
          </h2>
          <p className="mb-3 leading-relaxed">
            Choose your trade to see what to gather. Add a review date to your own calendar
            or prepare an early-access enquiry to send through your email app.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Use public business details only. Please keep private documents out of the form and
            email. Direct sending, automated registry checks and badge activation are in development.
            A checklist, enquiry or payment cannot verify a business, guarantee workmanship or
            secure a search ranking or AI citation.
          </p>
        </div>
        <form onSubmit={prepare} onChange={() => setDraft("")} className="space-y-8">
          <fieldset className="panel space-y-5 p-6 sm:p-8">
            <legend className="px-2 text-xl font-bold">1. Your business & location</legend>
            <label className="block">
              Business type
              <select
                className={inputClass}
                value={industry}
                onChange={(e) => {
                  setIndustry(e.target.value as Industry);
                  setScope(emptyScope);
                }}
              >
                {industryGroups.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {industries
                      .filter(([id]) => (group.ids as readonly string[]).includes(id))
                      .map(([id, label]) => (
                        <option key={id} value={id}>
                          {label}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </label>
            {industry === "insurance-services" && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                Keep the firm’s permissions and professional liability cover separate.{" "}
                <a href="/insurance-brokers" className="underline underline-offset-4" target="_blank" rel="noreferrer">
                  Open the broker and E&amp;O guide ↗
                </a>
              </p>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <label>
                Where do you operate?
                <select
                  className={inputClass}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                  <option value="bc">British Columbia, Canada</option>
                  <option value="other">Another province, state or country</option>
                </select>
              </label>
              <label>
                Business base / city *
                <input
                  className={inputClass}
                  name="city"
                  required
                  maxLength={100}
                  autoComplete="address-level2"
                />
              </label>
            </div>
            {location === "other" && (
              <label className="block">
                Province / state and country *
                <input className={inputClass} name="region" required maxLength={100} />
                <span className="mt-2 block text-sm text-muted-foreground">
                  The team will confirm your local requirements. Jurisdiction-specific examples
                  below are not a checklist of laws for other locations.
                </span>
              </label>
            )}
            <label className="block">
              Business description *
              <textarea
                className={inputClass}
                name="description"
                required
                rows={4}
                maxLength={1200}
                placeholder="Tell us what your business does, who you help and what makes your approach different."
              />
            </label>
            <div>
              <p className="font-semibold">Your three service keywords *</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Use a service or short phrase for each, such as drain cleaning, electrical
                contracting or freight hauling.
              </p>
              <div className="mt-3 grid gap-4 sm:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <label key={i}>
                    Keyword {i} *
                    <input className={inputClass} name={`keyword${i}`} required maxLength={60} />
                  </label>
                ))}
              </div>
            </div>
            <label className="block">
              Service areas *
              <textarea
                className={inputClass}
                name="serviceAreas"
                required
                rows={2}
                maxLength={500}
                placeholder="Cities, neighbourhoods, regions or routes you serve. Include any travel radius or remote coverage."
              />
            </label>
            <label className="block">
              How do you serve customers?
              <select className={inputClass} name="serviceMode">
                <option>At the customer’s location</option>
                <option>At our business premises</option>
                <option>Online / remote</option>
                <option>Transport routes / delivery</option>
                <option>A combination — described below</option>
              </select>
            </label>
            <label className="block">
              Services and operating jurisdictions *
              <textarea
                className={inputClass}
                name="services"
                required
                rows={3}
                maxLength={500}
                placeholder="What services do you offer, and in which provinces, states or countries?"
              />
            </label>
            <p className="text-sm text-muted-foreground">
              Describe business activities only. Do not include client, patient, investor, borrower
              or driver personal records. Checklists are preparation guides; the relevant regulator
              determines legal authorisation.
            </p>
            <div className="space-y-3">
              {["trucking", "logistics", "passenger"].includes(industry) && (
                <Option
                  checked={!!scope.usTransport}
                  onChange={() => toggle("usTransport")}
                  label="We operate or arrange transport in the United States"
                />
              )}
              {["trucking", "logistics"].includes(industry) && (
                <Option
                  checked={!!scope.dangerousGoods}
                  onChange={() => toggle("dangerousGoods")}
                  label="We handle, arrange or transport dangerous goods"
                />
              )}
              {industry === "financial" && (
                <>
                  <Option
                    checked={!!scope.investments}
                    onChange={() => toggle("investments")}
                    label="We offer investment advice or deal in securities"
                  />
                  <Option
                    checked={!!scope.insuranceAdvice}
                    onChange={() => toggle("insuranceAdvice")}
                    label="We advise on or sell insurance products"
                  />
                  <Option
                    checked={!!scope.financialTitles}
                    onChange={() => toggle("financialTitles")}
                    label="We use a financial advisor/planner title or professional designation"
                  />
                </>
              )}
              <p className="font-semibold">Which activities apply? Select all that fit.</p>
              <Option
                checked={scope.workers}
                onChange={() => toggle("workers")}
                label="We employ workers or use subcontractors"
              />
              {["catering", "events"].includes(industry) && (
                <Option
                  checked={scope.alcohol}
                  onChange={() => toggle("alcohol")}
                  label="We supply or serve alcohol"
                />
              )}
              {["creative", "events"].includes(industry) && (
                <Option
                  checked={scope.drone}
                  onChange={() => toggle("drone")}
                  label="We offer drone services"
                />
              )}
              {industry === "building" && (
                <Option
                  checked={scope.newHomes}
                  onChange={() => toggle("newHomes")}
                  label="We build new homes or undertake building-envelope work"
                />
              )}
              {["plumbing", "building", "other"].includes(industry) && (
                <Option
                  checked={scope.regulated}
                  onChange={() => toggle("regulated")}
                  label="We also perform regulated electrical, gas or similar work"
                />
              )}
            </div>
          </fieldset>
          <fieldset className="panel space-y-5 p-6 sm:p-8">
            <legend className="px-2 text-xl font-bold">2. Your preparation checklist</legend>
            <p className="text-muted-foreground">
              These are evidence categories for review, not a declaration that every document is
              legally required. Requirements depend on your work and location. Selecting “Ready”
              does not verify a credential. Open “Add a date to my calendar” to plan a review before a deadline.
            </p>
            <div aria-live="polite" className="space-y-4">
              {layers.map(([layer, detail]) => (
                <section key={layer} className="space-y-3">
                  <h2 className="text-xl font-bold">{detail.title}</h2>
                  <p className="text-muted-foreground">{detail.detail}</p>
                  {checklist
                    .filter((item) => item.layer === layer)
                    .map((item) => (
                      <div
                        key={`${industry}-${item.id}`}
                        className="rounded-md border border-border p-5"
                      >
                        <h3 className="text-lg font-bold">{item.title}</h3>
                        <p className="mt-1 text-sm text-[color:var(--acid)]">{item.when}</p>
                        <p className="mt-3 leading-relaxed text-muted-foreground">
                          {industry === "insurance-services" && item.id === "insurance"
                            ? "For errors and omissions (E&O) or professional indemnity cover, check the named firm, issuer, activities, territory and policy period. Keep certificates and policy numbers private."
                            : item.evidence}
                        </p>
                        {item.id === "insurance-licence" && (
                          <a className="mr-4 mt-3 inline-block underline underline-offset-4"
                            href="/insurance-brokers#registers" target="_blank" rel="noreferrer">
                            Find your market’s register ↗
                          </a>
                        )}
                        {item.source && (item.id !== "insurance-licence" || location === "bc") && (
                          <a
                            className="mt-3 inline-block underline underline-offset-4"
                            href={item.source}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {item.id === "insurance-licence" ? "Insurance Council of BC" : "Official guidance"} ↗
                          </a>
                        )}
                        <label className="mt-4 block text-sm">
                          Readiness — {item.title}
                          <select className={inputClass} name={item.id} defaultValue="">
                            <option value="">Select readiness</option>
                            {Object.entries(readinessStates).map(([value, label]) => (
                              <option key={value} value={value}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </label>
                        <CredentialReminder title={item.title} />
                      </div>
                    ))}
                </section>
              ))}
            </div>
            <details className="border-t border-border pt-4">
              <summary className="cursor-pointer font-semibold">
                What happens when a credential changes?
              </summary>
              <div className="mt-3 space-y-3 text-muted-foreground">
                <p>
                  In the planned vault, your business would keep one private copy of each
                  credential. If you renew an electrical licence, you would replace just that
                  record. Your current insurance and other trade certificates would stay on file.
                </p>
                <p>
                  Each record would have its own issuer, scope, effective date, expiry or renewal
                  date and last check. A renewal would need a fresh check. A reported early
                  termination would flag the affected claim for review, even before the expiry date.
                </p>
                <p>
                  The planned review keeps each claim’s state separate from checklist readiness.
                  Evidence statuses include {Object.values(verificationStatuses).join(", ")}.
                </p>
                <p>
                  Document files should stay private. A future public status will identify what was
                  checked, the scope and check date. A check is not a guarantee of workmanship, and
                  payment will not make a credential verified.
                </p>
              </div>
            </details>
          </fieldset>
          <fieldset className="panel space-y-5 p-6 sm:p-8">
            <legend className="px-2 text-xl font-bold">3. Contact & review</legend>
            <p className="text-muted-foreground">
              Required fields are marked *. No payment or credential document upload is involved.
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <label>
                Business / trading name *
                <input
                  className={inputClass}
                  name="business"
                  required
                  maxLength={150}
                  autoComplete="organization"
                />
              </label>
              <label>
                Your name *
                <input
                  className={inputClass}
                  name="contact"
                  required
                  maxLength={100}
                  autoComplete="name"
                />
              </label>
              <label>
                Reply email *
                <input
                  className={inputClass}
                  name="email"
                  type="email"
                  required
                  maxLength={180}
                  autoComplete="email"
                />
              </label>
              <label>
                Website / public portfolio (optional)
                <input
                  className={inputClass}
                  name="website"
                  maxLength={200}
                  placeholder="example.com"
                />
              </label>
            </div>
            <label className="block">
              Business phone (optional)
              <input
                className={inputClass}
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={50}
              />
            </label>
            <label className="block">
              Commercial readiness (optional)
              <select className={inputClass} name="commercial">
                <option>Not requested</option>
                <option>
                  I would like help with bonding, supplier references or commercial insurance
                  evidence
                </option>
                <option>
                  I would like help with carrier authority, cargo insurance or transport evidence
                </option>
                <option>Please help me choose the relevant evidence</option>
              </select>
            </label>
            <label className="block">
              Anything else we should know? (optional)
              <textarea className={inputClass} name="notes" rows={3} maxLength={1000} />
            </label>
            <p className="text-sm text-muted-foreground">
              Use public business information only. Leave out SINs, tax account numbers, passports,
              birth dates, financial records, private credentials, shipment details and personal
              records about clients, patients, investors, borrowers or drivers.
            </p>
            <label className="flex items-start gap-3">
              <input type="checkbox" required name="consent" className="mt-1 h-5 w-5 shrink-0" />
              <span>
                I agree to share these details with Industry Army Marketing’s review team for this
                enquiry and to be contacted about it. This is not a newsletter signup.
              </span>
            </label>
            <button className="acid-btn w-full justify-center" type="submit">
              Preview my enquiry
            </button>
            {draft && (
              <div
                className="space-y-4 rounded-md border border-[color:var(--acid)] p-5"
                role="status"
              >
                <h2 className="text-xl font-bold">Review your enquiry draft</h2>
                <p>
                  Open your email app to review and send the draft. Nothing is sent from this form.
                </p>
                <label className="block">
                  Your enquiry
                  <textarea readOnly className={inputClass} rows={10} value={draft} />
                </label>
                <a
                  className="acid-btn"
                  href={`mailto:${recipient}?subject=${encodeURIComponent("EyeSpyR early-access enquiry")}&body=${encodeURIComponent(draft)}`}
                >
                  Open email draft
                </a>
                <p className="text-sm text-muted-foreground">
                  No email app? Copy the text above into your webmail. Sending an enquiry does not
                  issue a badge or activate monitoring.
                </p>
              </div>
            )}
          </fieldset>
        </form>
      </section>
    </SiteLayout>
  );
}
function Option({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="mt-1 h-5 w-5 shrink-0 accent-[color:var(--acid)]"
      />
      <span>{label}</span>
    </label>
  );
}
