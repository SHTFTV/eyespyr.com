import { useId } from "react";

export const vaultFilmUrl = "/media/eyespyr-vault.mp4?v=30bdc457";
export const vaultPoster = "/media/eyespyr-vault.webp?v=30bdc457";
const captions = "/media/eyespyr-vault.vtt?v=30bdc457";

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
        poster={vaultPoster}
        aria-label="How EyeSpyR’s planned accreditation vault works"
        aria-describedby={caption}
      >
        <source src={vaultFilmUrl} type="video/mp4" />
        <track kind="captions" srcLang="en" label="English" src={captions} />
        <a href={vaultFilmUrl}>Open the 10-second EyeSpyR video</a>
      </video>
      <figcaption id={caption}>
        <strong>Inside the vault</strong>
        <span>10 sec · AI-generated preview</span>
        <span className="sr-only">
          Two people watch a vault lock on a laptop screen. In this preview of the planned
          service, search results and AI answers show a summary of the business’s identity,
          insurance and trade qualifications. The documents stay inside the vault.
        </span>
      </figcaption>
    </figure>
  );
}
