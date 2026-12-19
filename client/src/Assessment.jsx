const groups = [
  ['Release identity', ['name', 'Release name', 100], ['version', 'Version', 40]],
  ['Quality checks', ['tests', 'Tests passed (%)'], ['coverage', 'Code coverage (%)'],
    ['criticalBugs', 'Critical bugs'], ['highBugs', 'High severity bugs']],
  ['Security vulnerabilities', ['criticalVulns', 'Critical'], ['highVulns', 'High'],
    ['mediumVulns', 'Medium'], ['lowVulns', 'Low']],
  ['Deployment readiness', ['files', 'Changed files'], ['migration', 'Database migration', ['none','verified','unverified']],
    ['rollback', 'Rollback plan available?', ['yes','no']], ['staging', 'Staging verified?', ['yes','no']]],
]

function Field({ field: [key, label, options], value }) {
  const percent = key === 'tests' || key === 'coverage'
  const props = { name: key, required: true, defaultValue: typeof value === 'boolean' ? (value ? 'yes' : 'no') : value ?? '' }
  return <label>{label}
    {Array.isArray(options) ? <select {...props}>
      <option value="" disabled>Select status</option>
      {options.map(o => <option key={o} value={o}>{o[0].toUpperCase()+o.slice(1)}</option>)}
    </select> : options ? <input {...props} maxLength={options} pattern=".*\S.*" /> :
      <input {...props} type="number" min="0" max={percent ? 100 : Number.MAX_SAFE_INTEGER} step={percent ? 'any' : 1} />}
  </label>
}

export function Assessment({ item, save, cancel, busy }) {
  function submit(event) {
    event.preventDefault()
    const data = {}
    for (const [key, value] of new FormData(event.currentTarget)) {
      if (['name','version','migration'].includes(key)) data[key] = value.trim()
      else if (['rollback','staging'].includes(key)) data[key] = value === 'yes'
      else data[key] = Number(value)
    }
    save(data)
  }
  return <form className="panel" onSubmit={submit}>
    <p>All fields are required. Enter zero for counts with no findings.</p>
    {groups.map(([title, ...fields]) => <fieldset key={title}>
      <legend>{title}</legend>
      <div className="pair">{fields.map(field =>
        <Field key={field[0]} field={field} value={item?.input[field[0]]} />)}</div>
    </fieldset>)}
    <div className="actions"><button disabled={busy} className="primary">{busy ? 'Saving…' : 'Save and evaluate'}</button>
      <button type="button" disabled={busy} onClick={cancel}>Cancel</button></div>
  </form>
}

export function Badge({ decision }) {
  return <span className={'badge '+decision}>{decision}</span>
}

export function Details({ item, edit, remove, busy }) {
  const { input, score, factors, decision, level } = item
  const issues = factors.filter(f => f.points).sort((a,b) => Number(b.blocker)-Number(a.blocker) || b.points-a.points)
  return <>
    <section className="panel">
      <div className="row"><h2>{input.name} · {input.version}</h2>
        <div className="actions"><button disabled={busy} onClick={edit}>Edit</button>
          <button disabled={busy} className="danger" onClick={remove}>Delete</button></div></div>
      <p>Updated {new Date(item.updatedAt).toLocaleString()}</p>
      <div className="result">
        <div className="ring" style={{'--score': score+'%'}}><div><strong>{score}</strong> / 100<br/>{level} risk</div></div>
        <div><Badge decision={decision}/>
          <h3>{decision === 'GO' ? 'Proceed with monitoring' : decision === 'CAUTION' ? 'Review before deployment' : 'Hold deployment'}</h3>
          <p>{issues.some(f=>f.blocker) ? 'Hard blockers override the score.' : 'GO below 25 · CAUTION at 25–49 · NO-GO at 50+'}</p>
          <ul>{issues.map(f => <li key={f.label}>{f.blocker && <b className="danger">Blocker · </b>}{f.action}</li>)}</ul>
        </div>
      </div>
      <p>The score is a heuristic, not a probability of deployment failure.</p>
    </section>
    <section className="panel"><h2>Risk breakdown</h2>
      {factors.map(f => <div className="factor" key={f.label}>
        <div><b>{f.label}</b><p>{f.explanation}</p></div>
        <progress aria-label={f.label} value={f.points} max={f.max}/>
        <b>{f.points} / {f.max}</b></div>)}
    </section>
  </>
}
