export const fields = {
  name: { type: String, maxlength: 100 },
  version: { type: String, maxlength: 40 },
  tests: { type: Number, max: 100 },
  coverage: { type: Number, max: 100 },
  criticalBugs: { type: Number },
  highBugs: { type: Number },
  criticalVulns: { type: Number },
  highVulns: { type: Number },
  mediumVulns: { type: Number },
  lowVulns: { type: Number },
  files: { type: Number },
  migration: { type: String, enum: ['none', 'verified', 'unverified'] },
  rollback: { type: Boolean },
  staging: { type: Boolean },
}

export class InputError extends Error {}

export function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
      Object.keys(input).some(key => !Object.hasOwn(fields, key))) {
    throw new InputError('Expected a release object with only supported fields.')
  }
  const data = {}
  for (const [key, rule] of Object.entries(fields)) {
    const value = input[key]
    let valid
    if (rule.type === String) {
      valid = typeof value === 'string' && (rule.enum
        ? rule.enum.includes(value)
        : value.trim().length > 0 && value.length <= rule.maxlength)
    } else if (rule.type === Boolean) {
      valid = typeof value === 'boolean'
    } else {
      valid = Number.isFinite(value) && value >= 0 &&
        (rule.max ? value <= rule.max : Number.isSafeInteger(value))
    }
    if (!valid) throw new InputError('Missing or invalid field: ' + key)
    data[key] = typeof value === 'string' ? value.trim() : value
  }
  return data
}

export function classify(score) {
  if (score >= 75) return 'Critical'
  if (score >= 50) return 'High'
  if (score >= 25) return 'Medium'
  return 'Low'
}

export function evaluate(input) {
  const d = validate(input)
  const factors = []
  function add(label, max, penalty, explanation, action, blocker = false) {
    const points = Math.min(max, Math.ceil(penalty))
    factors.push({ label, max, points, explanation, blocker, action: points ? action : '' })
  }
  add('Test suite', 20, (100 - d.tests) / 2, d.tests + '% passed',
    'Resolve failing tests and rerun CI.', d.tests < 80)
  add('Coverage', 10, (80 - Math.min(80, d.coverage)) / 5, d.coverage + '% covered',
    'Add tests for uncovered paths to reach 80%.')
  add('Open bugs', 20, 20*d.criticalBugs + 5*d.highBugs,
    d.criticalBugs + ' critical, ' + d.highBugs + ' high',
    'Fix critical bugs first, then triage high severity defects.', d.criticalBugs > 0)
  add('Security', 20, 20*d.criticalVulns + 7*d.highVulns + 2*d.mediumVulns + d.lowVulns,
    [d.criticalVulns, d.highVulns, d.mediumVulns, d.lowVulns].join(' / ') + ' critical / high / medium / low',
    'Patch vulnerabilities by severity and rescan.', d.criticalVulns > 0)
  add('Change size', 5, d.files > 100 ? 5 : d.files > 25 ? 2 : 0,
    d.files + ' changed files', 'Split large changes or request an additional review.')
  add('Migration', 10, { none: 0, verified: 2, unverified: 10 }[d.migration],
    'Database migration: ' + d.migration, 'Rehearse migration and recovery on staging.', d.migration === 'unverified')
  add('Rollback', 5, d.rollback ? 0 : 5, d.rollback ? 'Plan available' : 'Plan missing',
    'Document and test a rollback plan.', !d.rollback)
  add('Staging', 10, d.staging ? 0 : 10, d.staging ? 'Verified' : 'Unverified',
    'Verify the release in staging.', !d.staging)
  const score = factors.reduce((sum, f) => sum + f.points, 0)
  const decision = factors.some(f => f.blocker) || score >= 50 ? 'NO-GO' : score >= 25 ? 'CAUTION' : 'GO'
  return { score, level: classify(score), decision, factors }
}
