import assert from 'node:assert/strict';
import {canTransition,compareEvidence,reviewInvitation} from '../src/lib/review-workflow.ts';
assert.equal(canTransition('collecting','published'),false);
assert.equal(canTransition('in_review','needs_information'),true);
assert.equal(canTransition('decision_ready','published'),true);
const record={businessId:'example-business',entityName:'Example Business',issuer:'Example issuer',reference:'EXAMPLE-1',scope:'Example scope',expiresOn:'2026-10-01',sha256:'example'};
assert.throws(()=>compareEvidence('another-business',[record],'2026-10-23'));
const result=compareEvidence('example-business',[record,{...record,entityName:'Different legal name'}],'2026-10-23');
assert(result.some(f=>f.field==='entity_name'&&f.status==='clarify'));
assert(result.some(f=>f.status==='expired'));
assert(result.some(f=>f.field==='duplicate_file'));
assert(result.every(f=>!['verified','fraud','five_eyes'].includes(f.status)));
const invitation=reviewInvitation({name:'Example Business',profileUrl:'https://www.eyespyr.com/'});
assert(invitation.body.includes('when the vault is ready'));
assert(!invitation.body.includes('https://vault'));
console.log('Review workflow checks passed. These checks do not certify live vault access or email delivery.');

const { assessReviewReadiness } = await import('../src/lib/five-eyes-assessment.ts');
const scope = 'example jurisdiction and work';
const asOf = '2026-01-20';
const checked = {
  id: 'licence', layer: 'licences_insurance', claim_title: 'Example licence',
  covered_scope: [scope], excluded_or_out_of_scope: [],
  issuer_or_source_name: 'Example authority', source_url_or_reference: 'Example reference',
  effective_date: '2025-01-01', expiry_or_renewal_date: '2026-12-31', last_checked_at: '2026-01-10',
  readiness_state: 'ready', verification_status: 'source_checked', origin: 'public_record_check',
};
const finding = {
  source_name: 'Example authority', source_url_or_reference: 'Example finding',
  observed_at: '2026-01-03', checked_at: '2026-01-11', scope: [scope],
  basis: 'official_record', materiality: 'material', status: 'unresolved',
};
function assess(evidence, findings = [], requiredEvidenceIds = ['licence']) {
  return assessReviewReadiness({ evidence, requiredEvidenceIds, findings, scope, asOf });
}
assert.equal(assess([checked]), 'reviewer_decision_needed');
assert.equal(assess([checked], [], ['licence', 'insurance']), 'evidence_incomplete');
assert.equal(assess([checked], [], []), 'evidence_incomplete');
assert.equal(assess([{ ...checked, verification_status: 'supplied' }]), 'evidence_incomplete');
assert.equal(assess([{ ...checked, origin: 'business_supplied' }]), 'evidence_incomplete');
assert.equal(assess([{ ...checked, expiry_or_renewal_date: '2026-01-19' }]), 'evidence_incomplete');
assert.equal(assess([{ ...checked, last_checked_at: '2026-01-21' }]), 'evidence_incomplete');
assert.equal(assess([{ ...checked, excluded_or_out_of_scope: [scope] }]), 'evidence_incomplete');
assert.equal(assess([checked], [finding]), 'on_hold');
assert.equal(assess([checked], [{ ...finding, basis: 'public_report' }]), 'evidence_incomplete');
assert.equal(assess([checked], [{ ...finding, status: 'resolved' }]), 'reviewer_decision_needed');
assert.equal(assess([checked], [{ ...finding, scope: ['different scope'] }]), 'reviewer_decision_needed');
assert.equal(assess([checked], [{ ...finding, scope: null }]), 'on_hold');
console.log('Five Eyes readiness and hold checks passed.');
