import { createFileRoute } from "@tanstack/react-router";
import { evidenceHead } from "@/components/EvidencePage";
import { VaultLegacyPage } from "@/components/VaultLegacyPage";
import { vaultPages } from "@/content/vault-pages";

const page = vaultPages.professional;

export const Route = createFileRoute("/professional-services")({
  head: () => evidenceHead(page.path, page.title, page.intro),
  component: () => <VaultLegacyPage page={page} />,
});
