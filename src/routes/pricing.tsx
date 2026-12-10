import { createFileRoute, Link } from "@tanstack/react-router";
import { EvidencePage, evidenceHead } from "@/components/EvidencePage";

const title = "$10 planned beta access";
const description = "Start with the free EyeSpyR checklist. Ask about the planned $10 beta and confirm the terms before paying.";

export const Route = createFileRoute("/pricing")({
  head: () => evidenceHead("/pricing", title, description),
  component: Pricing,
});

function Pricing() {
  return (
    <EvidencePage eyebrow="EyeSpyR access" title={title} intro={description} cards={[
      ["Available now", "Choose your industry and prepare an evidence checklist at no charge."],
      ["Planned beta", "Ask about the $10 beta and tell us which business records or project claims you want to organise. Checkout is in preparation."],
      ["Evidence determines verification", "Payment does not verify a business or activate a badge. Any TALC.tv project production or IAM marketing work is considered separately and requires its own approval and scope."],
    ]}>
      <div className="eye-page-next"><Link to="/beta-interest">Ask about the $10 beta ↗</Link></div>
    </EvidencePage>
  );
}
