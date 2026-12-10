import "@tanstack/react-start/server-only";
import { createDecipheriv } from "node:crypto";
import type { CampaignArticle } from "@/components/campaign-journal";

interface SealedPost {
  id: string;
  publishedAt: string;
  iv: string;
  tag: string;
  ciphertext: string;
}

interface OpenedPost {
  article: CampaignArticle & { publishedAt: string };
  imageBase64: string;
}

const paths = import.meta.glob<SealedPost>("../content/scheduled-journal/*.sealed.json", {
  eager: true,
  import: "default",
});
const schedule = Object.values(paths).sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));
const opened = new Map<string, OpenedPost>();

function openDuePost(post: SealedPost, key: Buffer): OpenedPost {
  const previous = opened.get(post.id);
  if (previous) return previous;
  const cipher = createDecipheriv("aes-256-gcm", key, Buffer.from(post.iv, "base64"));
  cipher.setAAD(Buffer.from(`eyespyr-journal-v1\n${post.id}\n${post.publishedAt}`));
  cipher.setAuthTag(Buffer.from(post.tag, "base64"));
  const data = Buffer.concat([cipher.update(post.ciphertext, "base64"), cipher.final()]);
  const payload: OpenedPost = JSON.parse(data.toString("utf8"));
  opened.set(post.id, payload);
  return payload;
}

function duePosts(now: number): OpenedPost[] {
  if (!schedule.length) return [];
  const secret = process.env.EYESPYR_JOURNAL_RELEASE_KEY ?? "";
  if (!/^[a-f\d]{64}$/.test(secret)) return [];
  const key = Buffer.from(secret, "hex");
  const released: OpenedPost[] = [];
  for (const post of schedule) {
    if (Date.parse(post.publishedAt) > now) break;
    try {
      released.push(openDuePost(post, key));
    } catch {
      // Keep the ordered queue stopped if the next exact packet cannot be read.
      console.error(`EyeSpyR could not open approved journal slot ${post.id}.`);
      break;
    }
  }
  return released.reverse();
}

export function releasedJournalCards() {
  return duePosts(Date.now()).map(({ article }) => {
    const { slug, title, description, date, image, imageAlt, publishedAt } = article;
    return { slug, title, description, date, image, imageAlt, publishedAt };
  });
}

export function releasedJournalArticle(slug: string) {
  return duePosts(Date.now()).find(({ article }) => article.slug === slug)?.article ?? null;
}

export function scheduledJournalImage(slug: string) {
  const post = duePosts(Date.now()).find(({ article }) => article.slug === slug);
  if (!post) return new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  const image = Buffer.from(post.imageBase64, "base64");
  return new Response(new Uint8Array(image), {
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Length": String(image.length),
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export function journalPublicationStatus() {
  const now = Date.now();
  const available = duePosts(now);
  return {
    scheduled: schedule.length,
    released: available.length,
    lastReleaseAt: available[0]?.article.publishedAt ?? null,
    nextReleaseAt: schedule.find(({ publishedAt }) => Date.parse(publishedAt) > now)?.publishedAt ?? null,
    blocked: schedule.some(({ publishedAt }) => Date.parse(publishedAt) <= now) &&
      available.length < schedule.filter(({ publishedAt }) => Date.parse(publishedAt) <= now).length,
  };
}
