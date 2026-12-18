import { PartnerBanners } from "@/components/PartnerBanners";
import { JournalCarousel } from "@/components/JournalCarousel";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, BriefcaseBusiness, Building2, FileCheck2, Pause, Play, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { VaultFilm } from "@/components/VaultFilm";
import { EvidenceBands } from "@/components/EvidenceBands";
import { evidenceHead } from "@/components/EvidencePage";
import { SiteLayout } from "@/components/SiteLayout";
import { loadScheduledJournalCards } from "@/lib/scheduled-journal.functions";

export const Route = createFileRoute("/")({
  loader: () => loadScheduledJournalCards(),
  preloadStaleTime: 0,
  head: () => evidenceHead("/", "Your accreditation verification vault for LLMs and search engines",
    "Prepare credentials once, track renewal dates and see what AI and search engines could read. Explore the planned EyeSpyR vault and start your free checklist."),
  component: Home,
});

const evidence = [
  { icon: Building2, title: "Business registration", text: "The legal name, trading name and registration record. Know which entity you are looking at." },
  { icon: FileCheck2, title: "Licences & insurance", text: "The issuer, reference, scope and relevant dates. Read what each record actually supports." },
  { icon: Award, title: "Credentials & distinctions", text: "Trade qualifications, professional designations, certifications and awards, linked to the organisation that issued them." },
  { icon: BriefcaseBusiness, title: "Expertise & experience", text: "Documented projects, specialisms and a clear account of the work the business actually does." },
];
const industries = [
  ["Contractors & trades", "Registration, trade qualifications, insurance and documented work."],
  ["Healthcare & wellness", "Professional registration, practice credentials and designations."],
  ["Trucking & transport", "Business identity, operating credentials and relevant certifications."],
  ["Professional & business services", "Qualifications, memberships, certifications, awards and field expertise."],
];
function HomeHero() {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [logoReplay, setLogoReplay] = useState(0);


  return (
    <section className="eye-home-hero" aria-labelledby="home-title">
      <div className="eye-hero-stage">
        <div className="eye-hero-copy">
          <p className="eye-kicker">Accreditation vault · In development</p>
          <h1 id="home-title">Prove it once. <em>Keep it current.</em></h1>
          <p className="eye-intro"><strong>Your accreditation verification vault for LLMs and search engines.</strong> We’re building EyeSpyR so you can keep licences, insurance and certificates on file and share proof without sending the same documents again.</p>
          <div className="eye-actions">
            <Link to="/verify-business">Start my free checklist</Link>
            <a href="#evidence-vault">Watch the vault preview</a>
          </div>
          <p className="eye-availability">Checklists and calendar downloads are available now. Private uploads and automatic monitoring are in development. <Link className="underline underline-offset-4" to="/beta-interest">Ask about the planned $10 beta.</Link></p>
        </div>
        <figure className="eye-film" data-playing={playing}>
          <video ref={film} muted loop playsInline preload="metadata" poster="/markett/hero-v1.webp"
            aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
            <source src="/markett/hero-v1.mp4" type="video/mp4" />
          </video>
          <div className="eye-logo-motion" key={logoReplay}>
            <img className="eye-hero-artwork" src="/brand/eyespyr-banner.webp" width="1630" height="656"
              alt="EyeSpyR in green and white, with a brass magnifying glass." fetchPriority="high" />
            <span className="eye-logo-lens" aria-hidden="true" />
            <span className="eye-logo-glint" aria-hidden="true" />
          </div>
          <figcaption>EyeSpyR brand film</figcaption>
          <div className="eye-film-controls">
            <button type="button" className="eye-logo-replay" aria-label="Replay EyeSpyR logo animation"
              onClick={() => {
                film.current?.pause();
                setLogoReplay((replay) => replay + 1);
              }}>
              <RotateCcw size={15} aria-hidden="true" />
              <span>Replay logo</span>
            </button>
            <button type="button" aria-label={playing ? "Pause evidence animation" : "Play evidence animation"}
              onClick={() => playing ? film.current?.pause() : void film.current?.play().catch(() => {})}>
              {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              {playing ? "Pause" : "Play film"}
            </button>
          </div>
        </figure>
      </div>

    </section>
  );
}

function Home() {
  const scheduled = Route.useLoaderData();
  return (
    <SiteLayout>
      <HomeHero />
      <section id="evidence-vault" className="eye-aeo vault-overview" aria-labelledby="evidence-vault-title">
        <div>
          <p className="eye-kicker">How the vault will work</p>
          <h2 id="evidence-vault-title">Share proof without resending the policy.</h2>
          <p>Imagine a second client asks for your insurance certificate. If the same work and dates are covered, you could share the approved summary again without digging out the policy.</p>
          <p>Customers, search engines and AI assistants could see the issuer, scope, dates and review status. The original would stay private.</p>
          <p>When a policy expires, a trade ticket needs renewal or an issuer reports a cancellation, only the affected record would need a fresh check.</p>
          <Link to="/evidence-vault">Explore the accreditation vault</Link>
        </div>
        <VaultFilm />
      </section>
      <EvidenceBands ids={["protection"]} />
      <section className="eye-evidence">
        <div className="eye-section-head">
          <div><p className="eye-kicker">Start with the record</p><h2>Make the important<br />details checkable.</h2></div>
          <p>A polished website is a starting point. A useful business profile connects its facts to named sources, clear scope and dates.</p>
        </div>
        <div className="eye-evidence-grid">
          {evidence.map(({ icon: Icon, title, text }) => (
            <article key={title}><Icon size={30} strokeWidth={1.6} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>
      <EvidenceBands ids={["gather", "layers"]} />
      <section className="eye-industries">
        <p className="eye-kicker">Contractors first. A broader purpose.</p>
        <h2>Every profession has<br />something worth checking.</h2>
        <div>{industries.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        <Link to="/network">Explore industries</Link>
      </section>
      <EvidenceBands ids={["brand"]} />
      <JournalCarousel scheduled={scheduled} />
      <div className="eye-home-partners"><PartnerBanners /></div>
      <section className="eye-close">
        <img src="/brand/eyespyr-mark.webp" width="80" height="80" alt="" loading="lazy" />
        <div><p className="eye-kicker">Start free</p><h2>Which credential comes due next?</h2><p>Choose your industry and add a review date to your calendar.</p></div>
        <Link to="/verify-business">Build my checklist</Link>
      </section>
    </SiteLayout>
  );
}
