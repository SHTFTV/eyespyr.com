import { useId } from "react";

/** Customer-supplied concept film. No customer files or real status records are shown. */
export function VaultFilm() {
  const caption = useId();
  return (
    <figure className="vault-film">
      <video
        width={1280}
        height={720}
        controls
        playsInline
        preload="none"
        poster="/media/eyespyr-vault.webp"
        aria-label="How EyeSpyR’s planned accreditation vault works"
        aria-describedby={caption}
      >
        <source src="/media/eyespyr-vault.mp4" type="video/mp4" />
        <track kind="captions" srcLang="en" label="English" src="/media/eyespyr-vault.vtt" />
        <a href="/media/eyespyr-vault.mp4">Open the 10-second EyeSpyR video</a>
      </video>
      <figcaption id={caption}>
        <strong>Inside the vault</strong>
        <span>10 sec · AI-generated preview</span>
        <span className="sr-only">
          Two people watch a laptop as private documents enter a vault. Only the approved
          summaries appear in search results and AI answers. This illustration shows a
          planned service. The soundtrack has music and effects, with no speech.
        </span>
      </figcaption>
    </figure>
  );
}
