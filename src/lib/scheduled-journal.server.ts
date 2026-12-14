import "@tanstack/react-start/server-only";
import { createDecipheriv, createECDH, hkdfSync } from "node:crypto";
import type { CampaignArticle } from "@/components/campaign-journal";

interface SealedPost {
  ephemeralPublicKey?: string;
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

// Only the public point is shared with the offline packager. The production
// secret and the domain-separated recipient private key stay on the server.
function recipient() {
  const material = process.env.EYESPYR_JOURNAL_RELEASE_KEY ?? "";
  if (!/^[a-f\d]{64}$/i.test(material)) return null;
  const ecdh = createECDH("prime256v1");
  ecdh.setPrivateKey(Buffer.from(hkdfSync("sha256", Buffer.from(material, "hex"), "EyeSpyR", "journal/recipient/v2", 32)));
  return ecdh;
}

function contentKey(post: SealedPost) {
  if (!post.ephemeralPublicKey) return Buffer.from(process.env.EYESPYR_JOURNAL_RELEASE_KEY ?? "", "hex");
  const receiver = recipient();
  if (!receiver) throw new Error("Publisher unavailable");
  const shared = receiver.computeSecret(Buffer.from(post.ephemeralPublicKey, "base64"));
  return Buffer.from(hkdfSync("sha256", shared, "EyeSpyR", "journal/packet/v2/" + post.id, 32));
}

function openDuePost(post: SealedPost): OpenedPost {
  const previous = opened.get(post.id);
  if (previous) return previous;
  const key = contentKey(post);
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
  const released: OpenedPost[] = [];
  for (const post of schedule) {
    if (Date.parse(post.publishedAt) > now) break;
    try {
      released.push(openDuePost(post));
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

export function journalFeed() {
  const xml = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const home = "https://www.eyespyr.com/journal";
  const items = releasedJournalCards().map(({ slug, title, description, publishedAt }) => {
    const url = home + "/" + encodeURIComponent(slug) + "/";
    return "<item><title>" + xml(title) + "</title><description>" + xml(description) +
      "</description><link>" + url + "</link><guid>" + url + "</guid><pubDate>" +
      new Date(publishedAt).toUTCString() + "</pubDate></item>";
  });
  return '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel>' +
    "<title>EyeSpyR Journal</title><link>" + home + "</link>" +
    "<description>Latest articles in the EyeSpyR evidence series</description>" +
    items.join("") + "</channel></rss>";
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
  const future = schedule.filter(post => Date.parse(post.publishedAt) > now);
  const last = schedule.at(-1);
  const interval = 4 * 60 * 60 * 1000;
  const gap = last ? Math.max(0, Math.floor((now - Date.parse(last.publishedAt)) / interval)) : 0;
  const unreadable = schedule.length - future.length - available.length;
  const missing = Math.max(0, 50 - schedule.length);
  return {
    scheduled: schedule.length,
    sealingPublicKey: recipient()?.getPublicKey("base64", "compressed") ?? null,
    released: available.length,
    lastReleaseAt: available[0]?.article.publishedAt ?? null,
    lastSlotAt: schedule[available.length - 1]?.publishedAt ?? null,
    nextReleaseAt: future[0]?.publishedAt ?? null,
    nextUnfilledSlotAt: missing && last ? new Date(Date.parse(last.publishedAt) + interval).toISOString() : null,
    queued: future.length,
    unfilled: missing,
    overdue: unreadable + Math.min(gap, missing),
    blocked: unreadable > 0,
    state: unreadable ? "blocked" : !missing && !future.length ? "complete" :
      !future.length ? "empty" : missing && future.length < 6 ? "low" : "ready",
  };
}
