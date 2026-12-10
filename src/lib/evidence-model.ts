export const evidenceLayers = {
  business_registration: {
    title: "Business Registration",
    detail:
      "Legal and trading names, operating jurisdiction and a public registry or municipal business-licence reference.",
  },
  licences_insurance: {
    title: "Licences & Insurance",
    detail:
      "Named issuer, reference, work and jurisdictions covered, and effective or renewal dates. No single policy covers every activity.",
  },
  credentials_distinctions: {
    title: "Credentials & Distinctions",
    detail:
      "Qualifications, designations, certifications, memberships and awards, with the issuer and applicable validity dates.",
  },
  expertise_experience: {
    title: "Expertise & Experience",
    detail:
      "Services, specialisms and documented projects, with evidence tied to the actual work and dates.",
  },
} as const;

export const readinessStates = {
  ready: "Ready",
  need_to_obtain_or_renew: "Need to obtain or renew",
  not_applicable_review: "Not applicable — please review",
} as const;

export const verificationStatuses = {
  supplied: "Supplied",
  in_review: "In review",
  reviewed: "Reviewed",
  source_checked: "Source checked",
  more_info_needed: "More information needed",
  unable_to_verify: "Unable to verify",
  expired: "Expired",
  unresolved: "Unresolved",
} as const;

export type EvidenceLayer = keyof typeof evidenceLayers;
export type IndustryVertical =
  | "contractors_trades"
  | "healthcare_wellness"
  | "transport_logistics"
  | "professional_services"
  | "other";

export type BusinessEvidenceProfile = {
  entity: {
    legal_name: string;
    trading_names: string[];
    industry_vertical: IndustryVertical;
    primary_trade_or_specialty: string;
    service_areas: { jurisdiction: string; scope_notes: string }[];
    public_web_presence: {
      website_url: string;
      public_profiles: string[];
      public_reviews_summary: string;
    };
  };
  evidence_items: EvidenceItem[];
  review_journey: {
    current_stage:
      | "page_card"
      | "invitation"
      | "private_credentials"
      | "comparison"
      | "reviewer_decision";
    open_discrepancies: string[];
    staged_notes: string;
  };
};

export type EvidenceItem = {
  id: string;
  layer: EvidenceLayer;
  claim_title: string;
  covered_scope: string[];
  excluded_or_out_of_scope: string[];
  issuer_or_source_name: string;
  source_url_or_reference: string;
  effective_date: string | null;
  expiry_or_renewal_date: string | null;
  last_checked_at: string | null;
  readiness_state: keyof typeof readinessStates;
  verification_status: keyof typeof verificationStatuses;
  origin: "business_supplied" | "public_record_check" | "reviewer_confirmed" | "planned_partner";
};
