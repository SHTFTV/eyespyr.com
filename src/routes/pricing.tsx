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
      ["Available now", "Build a free industry checklist and download calendar events to review expiring credentials."],
      ["Planned beta", "Tell us which accreditations, certificates and renewal dates you want the vault to track. Private uploads, automatic monitoring and checkout are in development."],
      ["Evidence determines verification", "Payment does not verify a business or activate a badge. Any TALC.tv project production or IAM marketing work is considered separately and requires its own approval and scope."],
    ]}>
      <div className="eye-page-next"><Link to="/beta-interest">Ask about the $10 beta ↗</Link></div>
    </EvidencePage>
  );
}
