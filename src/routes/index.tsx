import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, BriefcaseBusiness, Building2, FileCheck2, Pause, Play } from "lucide-react";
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
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches) film.current?.pause();
      else void film.current?.play().catch(() => {});
    };
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  return (
    <section className="eye-home-hero" aria-labelledby="home-title">
      <div className="eye-hero-stage">
        <div className="eye-hero-copy">
          <p className="eye-kicker">Business identity · Checkable expertise</p>
          <h1 id="home-title">Your source of truth for business <em>verification.</em></h1>
          <p className="eye-intro">Registration, credentials and the evidence behind your expertise. Built for contractors first. Designed for every profession.</p>
          <div className="eye-actions">
            <Link to="/verify-business">Prepare your business checklist</Link>
            <Link to="/beta-interest">Ask about the beta</Link>
          </div>
          <p className="eye-availability">We’re reviewing beta interest from a small group of operating businesses. Industry checklists are available now.</p>
        </div>
        <figure className="eye-film">
          <video ref={film} muted loop playsInline preload="metadata" poster="/markett/hero-v1.webp"
            aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
            <source src="/markett/hero-v1.mp4" type="video/mp4" />
          </video>
          <img className="eye-lens" src="/brand/eyespyr-lens.webp" width="680" height="590"
            alt="" fetchPriority="high" />
          <figcaption>Illustrated EyeSpyR brand sequence.<span className="hidden sm:inline"> A visual explanation of evidence, not a completed business verification.</span></figcaption>
          <button type="button" aria-label={playing ? "Pause evidence animation" : "Play evidence animation"}
            onClick={() => playing ? film.current?.pause() : void film.current?.play().catch(() => {})}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            {playing ? "Pause" : "Play"}
          </button>
        </figure>
      </div>
      <div className="eye-position">
        <p>One business. Its own evidence.</p>
        <span>Standalone registration &amp; credential checks</span><span>Contractors first</span><span>Source-led AEO</span>
      </div>
    </section>
  );
}

function Home() {
  return (
    <SiteLayout>
      <HomeHero />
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
      <section className="eye-aeo">
        <div>
          <p className="eye-kicker">Answer engine optimisation / AEO</p>
          <h2>Be the source<br />in your field.</h2>
          <p>Help people and answer engines understand who you are, what you know and where the evidence comes from. Build a consistent business identity, explain your specialisms and connect original expertise to supporting records.</p>
          <Link to="/trust-layer">See the source-of-truth framework</Link>
        </div>
        <div className="eye-profile">
          <p className="eye-kicker">Profile structure / Example only</p><h3>Your business</h3>
          <dl>{profile.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <small>Clear records support understanding. Search rankings and AI citations are not guaranteed.</small>
        </div>
      </section>
      <section className="eye-industries">
        <p className="eye-kicker">Contractors first. A broader purpose.</p>
        <h2>Every profession has<br />something worth checking.</h2>
        <div>{industries.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        <Link to="/network">Explore industries</Link>
      </section>
      <EvidenceBands ids={["protection", "brand"]} />
      <section className="eye-close">
        <img src="/brand/eyespyr-mark.webp" width="80" height="80" alt="" loading="lazy" />
        <div><p className="eye-kicker">Start with what you can support</p><h2>Put your business on a firmer foundation.</h2><p>Choose your industry and prepare the evidence that matters.</p></div>
        <Link to="/verify-business">Prepare my check</Link>
      </section>
    </SiteLayout>
  );
}
