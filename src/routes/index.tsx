import { JournalCarousel } from "@/components/JournalCarousel";
import { FiveEyesFloat } from "@/components/FiveEyesFloat";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, BriefcaseBusiness, Building2, FileCheck2, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EvidenceBands } from "@/components/EvidenceBands";
import { evidenceHead } from "@/components/EvidencePage";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/")({
  head: () => evidenceHead("/", "Your source of truth for business verification",
    "EyeSpyR helps businesses organise registration, licences, insurance, certifications and professional designations into checkable evidence. Contractors first."),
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
const profile = [
  ["Identity", "Legal & trading names"],
  ["Credentials", "Issuer + reference + scope"],
  ["Expertise", "Services + projects + authorship"],
  ["Evidence", "Original source + review date"],
];

function HomeHero() {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [logoReplay, setLogoReplay] = useState(0);


  return (
    <section className="eye-home-hero" aria-labelledby="home-title">
      <div className="eye-hero-stage">
        <div className="eye-hero-copy">
          <p className="eye-kicker">Business identity · Checkable expertise</p>
          <h1 id="home-title">Business verification starts with <em>evidence.</em></h1>
          <p className="eye-intro">EyeSpyR helps contractors and other businesses organise registration, licences, insurance and credentials into one evidence record. See what’s ready, what needs checking and what you can show a customer before they hire you.</p>
          <div className="eye-actions">
            <Link to="/verify-business">Prepare your business checklist</Link>
            <Link to="/beta-interest">Ask about the beta</Link>
          </div>
          <p className="eye-availability">We’re reviewing beta interest from a small group of operating businesses. Industry checklists are available now.</p>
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
  return (
    <SiteLayout>
      <HomeHero />
      <section id="evidence-vault" className="eye-aeo" aria-labelledby="evidence-vault-title">
        <div>
          <p className="eye-kicker">EyeSpyR evidence vault · In preparation</p>
          <h2 id="evidence-vault-title">Your credentials stay private. Your evidence can be found.</h2>
          <p>Keep original licences, registrations, insurance policies and professional credentials in a private vault for authorised review. Public access is limited to approved summaries.</p>
          <p>Those summaries give search engines and AI assistants clear facts they can reference about your business, including the source, scope, date and status of each check. That supports SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO).</p>
          <Link to="/evidence-vault">How the EyeSpyR vault works</Link>
          <p><Link to="/verify-business">Prepare your business checklist</Link></p>
        </div>
        <div className="eye-profile">
          <p className="eye-kicker">Public evidence summary · Example only</p><h3>What search and AI can read</h3>
          <dl>{profile.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <small>Private uploads are in preparation. Search rankings and AI citations are not guaranteed.</small>
        </div>
      </section>
      <FiveEyesFloat showBeta />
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
      <JournalCarousel />
      <section className="eye-talc" aria-labelledby="eye-talc-heading">
        <div>
          <p className="eye-kicker">TALC.tv</p>
          <h2 id="eye-talc-heading">Spread your message.</h2>
          <p>Bring TALC a real project, photos, video and the story behind the work. Explore where to share it with audiences interested in what you do.</p>
          <a className="acid-btn" href="https://talc.tv/">Explore TALC.tv</a>
        </div>
        <img src="https://talc.tv/markett/editorial-workshop-v2.webp" width="1536" height="864"
          alt="TALC illustration of a film crew documenting a craftsperson’s workshop." loading="lazy" />
      </section>
      <section className="eye-close">
        <img src="/brand/eyespyr-mark.webp" width="80" height="80" alt="" loading="lazy" />
        <div><p className="eye-kicker">Start with what you can support</p><h2>Put your business on a firmer foundation.</h2><p>Choose your industry and prepare the evidence that matters.</p></div>
        <Link to="/verify-business">Prepare my check</Link>
      </section>
    </SiteLayout>
  );
}
