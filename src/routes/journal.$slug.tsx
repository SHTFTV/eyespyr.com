import { createFileRoute, notFound } from "@tanstack/react-router";
import { JournalPage, journalPosts, type JournalArticle } from "@/components/ContentJournal";
import { loadScheduledJournalArticle } from "@/lib/scheduled-journal.functions";

const origin = "https://www.eyespyr.com";

export const Route = createFileRoute("/journal/$slug")({
  preloadStaleTime: 0,
  loader: async ({ params }): Promise<JournalArticle> => {
    const slug = params.slug;
    if (slug.length > 140 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw notFound();
    const post = journalPosts.find((candidate) => candidate.slug === slug) ?? await loadScheduledJournalArticle({ data: slug });
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData: post }) => {
    if (!post) return { meta: [{ title: "Article not found | EyeSpyR" }, { name: "robots", content: "noindex" }] };
    const image = new URL(post.shareImage ?? post.image, origin).href;
    const canonical = origin + "/journal/" + post.slug + (post.guidePath ? "" : "/");
    return { meta: [
      { title: post.title + " | EyeSpyR" },
      { name: "description", content: post.description },
      { property: "og:title", content: post.title },
      { property: "og:description", content: post.description },
      { property: "og:type", content: "article" },
      { property: "og:image:width", content: String(post.imageWidth ?? 1200) },
      { property: "og:image:height", content: String(post.imageHeight ?? 630) },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:alt", content: post.imageAlt ?? post.title },
      { property: "article:published_time", content: post.publishedAt ?? post.date },
      { name: "twitter:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: image },
    ], links: [{ rel: "canonical", href: canonical }] };
  },
  component: JournalArticleRoute,
  notFoundComponent: () => <JournalPage missing />,
});

function JournalArticleRoute() {
  return <JournalPage article={Route.useLoaderData()} />;
}
