import { createFileRoute } from "@tanstack/react-router";
import { JournalPage } from "@/components/ContentJournal";
import { loadScheduledJournalCards } from "@/lib/scheduled-journal.functions";

export const Route = createFileRoute("/journal/")({
  head: () => ({ meta: [{ title: "EyeSpyR journal | Practical reading" }] }),
  loader: () => loadScheduledJournalCards(),
  preloadStaleTime: 0,
  component: JournalIndex,
});

function JournalIndex() {
  return <JournalPage scheduled={Route.useLoaderData()} />;
}
