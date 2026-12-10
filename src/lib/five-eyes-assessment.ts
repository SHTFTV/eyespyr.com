import { evidenceLayers, type EvidenceItem } from "./evidence-model";

export const fiveEyesDimensions = [
  ...Object.entries(evidenceLayers).map(([id, layer]) => ({ id, ...layer })),
  {
    id: "track_record",
    title: "Track Record & Open Issues",
    detail:
      "Consider dated complaints, corroborated patterns, responses and documented resolutions. Public reviews are leads for review. Social activity is a measure of visibility.",
  },
] as const;

export type TrackRecordFinding = {
  source_name: string;
  source_url_or_reference: string;
  observed_at: string;
  checked_at: string;
  /** Null means the reviewer found a business-wide issue. */
  scope: string[] | null;
  basis: "public_report" | "official_record" | "corroborated";
  materiality: "material" | "other";
  status: "in_review" | "unresolved" | "resolved";
};

export const assessmentOutcomes = {
  on_hold: "Hold for reviewer decision",
  evidence_incomplete: "Evidence incomplete",
  reviewer_decision_needed: "Reviewer decision needed",
} as const;

function isDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T00:00:00Z");
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function assessReviewReadiness({
  evidence,
  requiredEvidenceIds,
  findings,
  scope,
  asOf,
}: {
  evidence: readonly EvidenceItem[];
  requiredEvidenceIds: readonly string[];
  findings: readonly TrackRecordFinding[];
  scope: string;
  asOf: string;
}): keyof typeof assessmentOutcomes {
  if (!isDate(asOf) || !scope.trim()) return "evidence_incomplete";

  const relevantFindings = findings.filter(
    (finding) => finding.scope === null || finding.scope.includes(scope),
  );
  const hasMaterialHold = relevantFindings.some(
    (finding) =>
      finding.materiality === "material" &&
      finding.status === "unresolved" &&
      finding.basis !== "public_report" &&
      Boolean(finding.source_name.trim() && finding.source_url_or_reference.trim()) &&
      isDate(finding.observed_at) &&
      isDate(finding.checked_at) &&
      finding.observed_at <= finding.checked_at &&
      finding.checked_at <= asOf,
  );
  if (hasMaterialHold) return "on_hold";

  const hasOpenMaterialFinding = relevantFindings.some(
    (finding) => finding.materiality === "material" && finding.status !== "resolved",
  );
  if (hasOpenMaterialFinding || !requiredEvidenceIds.length) return "evidence_incomplete";

  const hasMissingOrOutOfScopeEvidence = requiredEvidenceIds.some((id) => {
    const items = evidence.filter((item) => item.id === id);
    if (items.length !== 1) return true;
    const [item] = items;
    return (
      !item ||
      item.verification_status !== "source_checked" ||
      (item.origin !== "public_record_check" && item.origin !== "reviewer_confirmed") ||
      !item.issuer_or_source_name.trim() ||
      !item.source_url_or_reference.trim() ||
      !item.last_checked_at ||
      !isDate(item.last_checked_at) ||
      item.last_checked_at > asOf ||
      (item.effective_date !== null &&
        (!isDate(item.effective_date) || item.effective_date > asOf)) ||
      (item.expiry_or_renewal_date !== null &&
        (!isDate(item.expiry_or_renewal_date) || item.expiry_or_renewal_date < asOf)) ||
      !item.covered_scope.includes(scope) ||
      item.excluded_or_out_of_scope.includes(scope)
    );
  });
  return hasMissingOrOutOfScopeEvidence ? "evidence_incomplete" : "reviewer_decision_needed";
}
