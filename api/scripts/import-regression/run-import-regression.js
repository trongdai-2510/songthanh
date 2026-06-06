const fs = require('node:fs');

const caseMap = [
  ['TC-IMP-001', ['POST /song-thanh/import-batches/intake'], 'Intake creates batch, raw_data, and staging rows without official products.'],
  ['TC-IMP-002', ['GET /song-thanh/import-batches'], 'Batch list exposes imported batch read model.'],
  ['TC-IMP-003', ['GET /song-thanh/import-batches/:id'], 'Batch detail exposes stats.'],
  ['TC-IMP-004', ['GET /song-thanh/import-batches/:id/pending-product-groups'], 'Pending product groups remain readable.'],
  ['TC-IMP-005', ['GET /song-thanh/import-batches/:id/pending-variants'], 'Pending variants remain readable.'],
  ['TC-IMP-006', ['GET /song-thanh/import-batches/:id/conflicts'], 'Detected conflicts remain readable.'],
  ['TC-IMP-007', ['POST /song-thanh/import-batches/:id/taxonomy-baseline-bootstrap'], 'Taxonomy bootstrap is idempotent.'],
  ['TC-IMP-008', ['POST /song-thanh/import-batches/:id/review-transition'], 'Review transition validates readiness blockers.'],
  ['TC-IMP-009', ['GET /song-thanh/import-batches/:id/readiness'], 'Readiness reports current blockers and planned actions.'],
  ['TC-IMP-010', ['POST /song-thanh/import-conflicts/:id/resolve'], 'Conflict resolution updates conflict state only.'],
  ['TC-IMP-011', ['POST /song-thanh/import-batches/:id/apply'], 'Apply creates official rows from approved staging rows.'],
  ['TC-IMP-012', ['POST /song-thanh/import-batches/:id/apply'], 'Apply preserves pending rows after official write.'],
  ['TC-IMP-013', ['POST /song-thanh/import-batches/:id/apply'], 'Apply blocks non-ready batches.'],
  ['TC-IMP-014', ['POST /song-thanh/import-batches/:id/apply'], 'Already applied batch is blocked.'],
  ['TC-IMP-015', ['GET /song-thanh/import-batches/:id/readiness'], 'Failed or blocked batches remain readable.'],
  ['TC-IDEMP-001', ['POST /song-thanh/import-batches/:id/apply'], 'Re-import reuses existing product_group through import_mapping.'],
  ['TC-IDEMP-002', ['POST /song-thanh/import-batches/:id/apply'], 'Re-import reuses existing product_variant through import_mapping or identity.'],
  ['TC-PRICE-001', ['POST /song-thanh/import-batches/intake', 'POST /song-thanh/import-batches/:id/apply'], 'Valid public price applies to pending and official variant.'],
  ['TC-PRICE-002', ['POST /song-thanh/import-batches/intake', 'POST /song-thanh/import-batches/:id/apply'], 'contact_for_quote applies with null amount.'],
  ['TC-PRICE-003', ['POST /song-thanh/import-conflicts/:id/resolve', 'POST /song-thanh/import-batches/:id/apply'], 'Invalid rerun price requires manual_edit and does not overwrite valid official price.']
];

const fixture = process.env.IMPORT_REGRESSION_WORKBOOK;
const apiBaseUrl = process.env.IMPORT_REGRESSION_API_BASE_URL;

console.log('Import regression case map');
for (const [id, routes, summary] of caseMap) {
  console.log(`${id}: documented | routes=${routes.join(', ')} | ${summary}`);
}

if (!fixture) {
  console.log('Integration execution: SKIPPED: IMPORT_REGRESSION_WORKBOOK is not set.');
  process.exit(0);
}

if (!fs.existsSync(fixture)) {
  console.error('Integration execution: FAIL: IMPORT_REGRESSION_WORKBOOK does not exist.');
  process.exit(1);
}

if (!apiBaseUrl) {
  console.log('Integration execution: SKIPPED: IMPORT_REGRESSION_API_BASE_URL is not set.');
  process.exit(0);
}

console.log('Integration execution: SKIPPED: HTTP regression runner is intentionally not enabled without a QA auth token.');
