import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { journalPosts, type JournalCard } from "./ContentJournal";

const publicationDate = new Intl.DateTimeFormat("en-CA", { dateStyle: "medium", timeZone: "UTC" });
export function JournalCarousel({ scheduled }: { scheduled: JournalCard[] }) {
  const posts = [...scheduled, ...journalPosts].sort((first, second) => second.date.localeCompare(first.date));
  const trackRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    function update() {
      if (!track) return;
      setPosition({
        start: track.scrollLeft < 2,
        end: track.scrollWidth - track.clientWidth - track.scrollLeft < 2,
      });
    }
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      track.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  function move(direction: number) {
    const track = trackRef.current;
    if (!track) return;
    const first = track.children.item(0) as HTMLElement | null;
    const second = track.children.item(1) as HTMLElement | null;
    if (!first || !second) return;
    const step = second.offsetLeft - first.offsetLeft;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * step, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <section className="eye-journal" aria-labelledby="eye-journal-title" aria-roledescription="carousel">
      <header className="eye-journal__header">
        <h2 id="eye-journal-title">From the EyeSpyR Journal</h2>
        <a href="/journal">View all posts</a>
        <div className="eye-journal__controls">
          <button type="button" aria-label="Previous article" aria-controls="eye-journal-articles" disabled={position.start} onClick={() => move(-1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next article" aria-controls="eye-journal-articles" disabled={position.end} onClick={() => move(1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div className="eye-journal__track" id="eye-journal-articles" ref={trackRef} role="group" aria-label="Journal articles" tabIndex={0}>
        {posts.map((post) => (
          <a className="eye-journal__card" key={post.slug} href={`/journal/${post.slug}`}>
            <img src={post.image} alt="" width={600} height={338} loading="lazy" decoding="async" />
            <time dateTime={post.date}>{publicationDate.format(new Date(post.date))}</time>
            <h3>{post.title}</h3>
            <p>{post.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
