const published = "2026-12-09";

function post(
  slug: string,
  title: string,
  description: string,
  guidePath: string,
  image: string,
  sections: [string, string][],
) {
  return { slug, title, description, guidePath, image, date: published, sections, shareImage: `/journal-cards/${slug}.jpg` };
}

export const vaultJournalPosts = [
  post("private-credentials-public-proof", "Private credentials and public proof can work together",
    "Decide what belongs in a private evidence file and what you can safely show a buyer or search engine.",
    "/evidence-vault", "/markett/protection-layer-v2.jpg", [
      ["Start with the buyer’s decision", "A customer asks for proof you can take a job in their area. First decide which fact they need. It might be the business name on an agreement, the appropriate trade licence or the scope of the existing policy. Each is its own question. A clean answer identifies the holder, responsible source and check date, then tells the customer where they can confirm the result."],
      ["Keep the file restricted", "Save originals in an authorised system. Review access should apply to the business, purpose and assigned reviewer. A public page usually needs only an approved result and link to a public issuer where appropriate. Redact sensitive identifiers and avoid including client records. EyeSpyR private uploads are in preparation. While you wait, organise the issuer references and renewal dates in the available checklist and keep the files in your secure system."],
      ["Make the summary shareable", "Put the public result in readable text so prospects, search crawlers and retrieval-enabled assistants can find it when they access the page. Put the qualification next to the claim. If a policy scope covers a certain type of activity, state the activity. If the licence status is still unknown, say so. The buyer can use the summary without receiving the original PDF, and your team has a consistent answer for the next enquiry."],
    ]),
  post("prepare-business-registration-evidence", "Match your trading name to the business a customer hires",
    "Build a registration record that connects your public brand, legal entity and service area.",
    "/evidence-vault", "/markett/source-records-v2.webp", [
      ["Follow the name from search to invoice", "A prospect sees your brand on a truck, finds it on Maps and later gets an estimate from a legal entity with a different name. Write down the brand, legal name and operating jurisdiction in one place. Look for an appropriate public registry or business-licence reference that supports the connection. Record where each name was seen and when. A trading name and registered entity can belong together, but the connection needs a source."],
      ["Resolve near matches", "Imagine a business called Summit Garage in two cities. A directory page might point to the wrong firm even when the name and category look right. Check the operating jurisdiction, contact domain and legal name before carrying the reference into the record. If the registry shows a close result and the city or holder differs, save the discrepancy with the source. Ask who signs the contract before deciding whether the match belongs to the profile."],
      ["Make public details consistent", "Once the identity is established, show the registered and trading names where they help a customer understand the agreement. Use the same approved description on the service page and profile. Distinguish a registered office from an area the team serves. This gives clients a way to recognise the business across more than one source and helps search tools tie the correct pages together."],
    ]),
  post("review-licence-insurance-renewal-dates", "Give every licence and policy a scope and renewal date",
    "Use a simple review routine to catch expired records and gaps before quoting work.",
    "/evidence-vault", "/markett/protection-layer-v2.jpg", [
      ["Record the issuer and activity", "Give each document a holder, issuer, relevant activity, check date and renewal or expiry date. Keep a municipal licence, a specialised trade licence, general liability and vehicle coverage on separate rows. A job can change while a policy remains current. Reopening a scope question is part of using the record well."],
      ["Work from a real renewal question", "A business renews a policy while preparing a quote that includes work outside its normal service area. The reviewer first confirms the named insured and the new dates. The person handling the quote identifies which activity and location need clarification. If the issuing source has yet to confirm the scope, record that status. A current date answers one part of the question while scope remains open."],
      ["Set an owner for the next check", "Give each high-priority record a next action and the name of the person who will handle it. When the issue is resolved, update the public summary and record the scope and date behind the change. If an old document supported an earlier project, keep it tied to that project. A date in your checklist should trigger review or renewal, not silently create a public promise about future coverage."],
    ]),
  post("publish-credential-details-with-scope", "Make credentials and distinctions useful to a buyer",
    "Show who earned a credential, what it applies to and when it was last checked.",
    "/evidence-vault", "/markett/source-signals-v2.webp", [
      ["Separate the holder from the firm", "Suppose a trade company employs a technician who completed a manufacturer’s course. The credential belongs to the individual. Identify the course and issuer, then state the individual’s relationship to the company and the activity the training covered. If the buyer needs an authority for regulated work, check that with its own issuer. A meaningful description lets the buyer understand why this credential matters to the service."],
      ["Keep awards and awards dates together", "A project award may recognise an installation in a specific year. The project team can share the title, issuer, year and its own contribution when it has permission. Preserve those details in the evidence record so the website can keep the award attached to the fact the issuer actually recognised. If a membership renews, give it the appropriate date and status independently."],
      ["Use the right detail level", "For each public credential, ask which fact the customer will use to decide what to do next. A named professional and a public issuer lookup may be enough. Internal identifiers and correspondence stay with restricted evidence. Use Ready for document preparation and a separate status for source review. The checklist is open now. Private upload and managed review remain staged."],
    ]),
  post("write-evidence-backed-project-case", "Turn a real project into a source customers can cite",
    "Show firsthand expertise with attributed scope, dates and original project context.",
    "/evidence-vault", "/markett/source-provenance-v2.webp", [
      ["Pick a decision worth explaining", "Choose a job that answered a question customers ask. A shop may have changed a bracket design when a fitment issue appeared. A carpenter may have reopened a quote when the existing structure differed from the drawings. Record what was observed, who made the decision, what changed and when the work was done. Real details give the story lasting value."],
      ["Give contributors their own roles", "When more than one business was involved, compare the proposed story with approved records and confirm who performed each task. Get the necessary permissions for names and photos. If another company supplied a component, distinguish supply from installation. Use the contributor’s actual role and limit the story to the work the evidence supports."],
      ["Put the useful answer on the service page", "Summarise the problem and decision in plain text and link to the complete case. Keep the project dates and limitations attached. Customers can compare the situation to their own, and retrieval-enabled assistants have a specific source they may consult. Experience is demonstrated through the work itself. Source links, bylines and factual updates keep the account useful beyond publication day."],
    ]),
  post("follow-public-brand-evidence", "Follow a public social post back to the business behind the work",
    "Use social profiles and third-party mentions as leads for deeper identity and project checks.",
    "/brand-identity", "/markett/source-provenance-v2.webp", [
      ["Log the original post", "Two local firms share a final photo of the same renovation. Save the original public links, date, stated location and wording for each. Check that each account belongs to the business you’re recording. A share or tag gives you a lead. Ask who owned the scope and look for an authorised project description or independent reference that answers that question."],
      ["Clarify the attribution", "Suppose one firm supplied drywall and the other installed it. Record the contributions separately with the sources that support each. If the businesses disagree, keep the conflict attached to the claim and seek clarification. A public case can name the roles only with adequate evidence and permission. Keep personal accounts, private messages and unsupported allegations out of the published record."],
      ["Use the result for protection", "A durable record helps you correct an outdated or overstated website claim and support an accurate account of the work. Where a material discrepancy remains, a human reviewer can consider it within the planned protection workflow. The process is staged. A business can begin today by keeping a public source log and using it to maintain consistent profiles, credit collaborators and check service claims."],
    ]),
  post("carrier-entity-cargo-and-lane-checks", "A load changed hands. Check the carrier before the route.",
    "Prepare the operating, coverage and lane records that belong to the actual transportation provider.",
    "/transportation", "/markett/source-signals-v2.webp", [
      ["Identify the operating party", "A dispatcher assigns a refrigerated shipment and later replaces the carrier. Start by identifying the contracting business, dispatch role and entity performing the haul. Record the applicable public operating source and jurisdiction. Compare the authority holder with the proposed operator. Have the shipper’s responsible person establish whether the change requires new confirmation before pickup."],
      ["Check what changed about the job", "The route and cargo may be identical while the performing business and equipment change. Record the carrier’s actual role and which coverage or special requirements need a source check. Keep commercial vehicle and cargo evidence distinct. Preserve the earlier check as evidence for the original carrier and note who will request the updated confirmation."],
      ["Keep the public account appropriate", "A transport firm can publish an approved summary of operating scope and a general example of its lane or equipment experience. The public page should leave individual driver records, customer shipment details and sensitive routing information out. A useful coverage entry names the issuer and date when appropriate and says what the reviewer could establish for the stated activity. Where the new check is pending, record it that way."],
    ]),
  post("practice-and-practitioner-credentials", "Who holds the credential when a clinic adds a practitioner?",
    "Keep the practice and individual provider clear for patients and referrers.",
    "/healthcare", "/markett/source-records-v2.webp", [
      ["Separate practice and clinician", "A clinic announces a new practitioner on its website. Record the clinic’s identity, the practitioner’s professional name, the service location and intended role. Check the appropriate public register for the named person and jurisdiction where applicable. A clinic listing helps patients find the practice. The issuer’s record provides a separate source for a professional status."],
      ["Use exact professional language", "Describe what the source supports rather than upgrading a workshop, membership or supplied biography into an authority claim. If the practitioner serves multiple locations, keep the scope and jurisdiction of each check visible. Record an open issue if the names or current status cannot be reconciled, and direct the reader to the official issuer where appropriate."],
      ["Maintain the current practice page", "Publish the name, role and approved credential summary. Update it when a practitioner changes location or leaves. Retain dates on older professional articles so the recorded role remains understandable. Use service explanations and process examples that exclude patient data. Keep the team’s checklist focused on the business and credential evidence while managed private intake remains in preparation."],
    ]),
  post("contractor-quote-and-trade-scope", "A renovation quote can involve more than one licence holder",
    "Give a project customer a clear account of who performs each specialised scope.",
    "/contractors-and-trades", "/markett/source-provenance-v2.webp", [
      ["Mark the trades on the quote", "A general contractor quotes a kitchen remodel with cabinets, plumbing and changes to electrical circuits. Start by recording the business signing the contract and who is expected to do each specialised activity. A description of the general scope can sit beside the trade-specific records. Where the responsible party has not been chosen, the assignment is still open."],
      ["Check the right source for each party", "Use the applicable issuer or public lookup for the credential relevant to the task and jurisdiction. Keep commercial liability separate with its issuer, scope and dates. A photo or review from a past job can be useful experience evidence. It says little about the identity and status of the specialist proposed for the new contract."],
      ["Update the record when the team changes", "If another electrician is brought in halfway through planning, reopen the affected checks for the actual firm. Keep the prior result attached to its original subject and date. If the project becomes a public case later, describe who did the actual work and obtain permission where required. This helps buyers understand the roles and gives the contractor an accurate project record to share."],
    ]),
  post("firm-credentials-and-signed-work", "Keep a professional credential attached to its holder",
    "Prepare a firm-level profile that credits individual expertise and states who is responsible today.",
    "/professional-services", "/markett/source-records-v2.webp", [
      ["Connect the project to the person", "A prospective client sees a project case where a former team member reviewed a specialised deliverable. The business needs two accurate statements. It can show who was responsible for the earlier work and separately say who is expected to lead a new engagement. Keep the dates and relationship with each claim so the reader can see which question each source answers."],
      ["Check the incoming role", "Record the new engagement lead’s actual responsibilities, any pertinent qualification and the appropriate issuer. If a professional designation concerns a particular jurisdiction or specialism, write that scope beside the name. Confirm any coverage question with the source suited to that policy. A colleague’s designation and the firm’s general service claim each require their own context."],
      ["Publish the minimum useful account", "A public profile can show the original project’s authorised attribution, the current service owner and the source checked for relevant credentials. Client records and commercial details stay restricted. Make technical bylines clear and date reviews of durable articles. This gives a prospective client a knowledgeable point of contact and helps a search system distinguish the firm’s services from an individual’s role."],
    ]),
  post("broker-pilot-evidence-handoff", "What a broker can contribute to a contractor’s evidence record",
    "See how the proposed InsuranceBrokers.io pilot could turn recurring coverage questions into scoped evidence.",
    "/insurance-brokers", "/markett/protection-layer-v2.jpg", [
      ["Start with a coverage question", "A contractor wants to know what evidence is relevant for a new quote. A broker may be able to identify the insured entity, record, covered activity and dates to confirm with the appropriate source. Capture the scope of the question and the response. A client relationship or introduction provides context for the handoff while the evidence item retains its own origin and status."],
      ["Leave other checks with the right issuer", "The business can use the same preparation process to assemble municipal licence references, trade credentials and work history. Each of those needs a suitable source. If a qualified trade partner performs the work, record that entity and its scope on a separate line. EyeSpyR’s reviewer would decide what the evidence supports, what remains open and what can be released in a public summary."],
      ["Know what the pilot would test", "InsuranceBrokers.io is the proposed first power partner. A useful pilot would test whether businesses can assemble records efficiently and whether buyers can understand coverage scope without receiving a bundle of originals. Formal partner services and uploads remain in preparation. Starting a checklist now lets a contractor identify its biggest evidence gaps before joining a future pilot."],
    ]),
];
