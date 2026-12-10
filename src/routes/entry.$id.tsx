import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/entry/$id")({
  head: () => ({
    meta: [
      { title: "Public evidence entry unavailable — EyeSpyR" },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: EntryPage,
});

function EntryPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="EyeSpyR evidence records" title="No public evidence record" />
      <section className="mx-auto max-w-4xl space-y-4 px-5 pb-24 sm:px-8">
        <p>
          There is no approved public evidence summary at this address. Public records will show the
          source, scope, check date and status of each published claim.
        </p>
        <a className="acid-btn" href="/business-review">
          See the staged review journey
        </a>
      </section>
    </SiteLayout>
  );
}
