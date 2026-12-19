import { useEffect, useState } from 'react'
import { Assessment, Badge, Details } from './Assessment'
import { api } from './api'

function History({ rows, open, recent, all }) {
  const [query, search] = useState('')
  const [filter, select] = useState('')
  const visible = recent ? rows.slice(0,5) : rows.filter(({ input, decision }) =>
    (!filter || filter === decision) && (input.name+' '+input.version).toLowerCase().includes(query.trim().toLowerCase()))
  return <section className="panel">
    <div className="row"><h2>{recent ? 'Recent releases' : 'All releases'}</h2>
      {recent && <button onClick={all}>View history →</button>}</div>
    {!recent && <div className="pair filters">
      <label>Search<input type="search" placeholder="Name or version" value={query} onChange={e=>search(e.target.value)}/></label>
      <label>Decision<select value={filter} onChange={e=>select(e.target.value)}>
        <option value="">All decisions</option><option>GO</option><option>CAUTION</option><option>NO-GO</option>
      </select></label></div>}
    {!visible.length && <div className="empty">{rows.length ? 'No matching releases. Try a different search or decision.' : 'No releases yet. Create your first assessment to see results here.'}</div>}
    {visible.map(r => <button className="release" key={r.id} onClick={()=>open(r.id)}>
      <span>{r.input.name}<small>{r.input.version}</small></span>
      <span>{r.score} / 100<small>{r.level} risk</small></span>
      <Badge decision={r.decision}/><small>{new Date(r.updatedAt).toLocaleDateString()} ›</small>
    </button>)}
  </section>
}

const home = 'Dashboard', historyPage = 'Release history', create = 'New assessment', details = 'Release details', edit = 'Edit assessment'

export default function App() {
  const [page, setPage] = useState(home)
  const [item, setItem] = useState(null)
  const [data, setData] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [attempt, retry] = useState(0)
  function go(next, notice = '') {
    setError('')
    setMessage(notice)
    setData(null)
    setPage(next)
    retry(n=>n+1)
    window.scrollTo(0,0)
  }
  const listing = page === home || page === historyPage
  useEffect(()=>{
    if (!listing) return
    const controller = new AbortController()
    const get = path => api(path, {signal: controller.signal})
    Promise.all([get('/releases'), page === home && get('/summary')])
      .then(([rows, summary])=>{ if (!controller.signal.aborted) setData({ rows, summary }) })
      .catch(e=>{ if (!controller.signal.aborted) setError(e.message) })
    return ()=>controller.abort()
  },[page, listing, attempt])

  async function perform(task) {
    setBusy(true)
    setError('')
    setMessage('')
    try { await task() }
    catch (e) { setError(e.message); window.scrollTo(0,0) }
    finally { setBusy(false) }
  }
  function open(id) {
    perform(async ()=>{
      setItem(await api('/releases/'+id))
      go(details)
    })
  }
  function save(input) {
    perform(async ()=>{
      const updating = page === edit
      setItem(await api(updating ? '/releases/'+item.id : '/releases', {
        method: updating ? 'PUT' : 'POST', body: JSON.stringify(input),
      }))
      go(details, updating ? 'Release updated and reevaluated.' : 'Assessment saved.')
    })
  }
  function remove() {
    if (window.confirm('Permanently delete '+item.input.name+' '+item.input.version+'?')) {
      perform(async ()=>{
        await api('/releases/'+item.id, { method: 'DELETE' })
        go(historyPage, 'Release deleted.')
      })
    }
  }
  const stats = data?.summary
  return <div className="shell">
    <aside><div className="brand"><span>RG</span> ReleaseGuard</div>
      <nav aria-label="Workspace">{[home,create,historyPage].map((link,i)=>
        <button key={link} disabled={busy} aria-current={page===link ? 'page' : undefined} onClick={()=>go(link)}>
          <span aria-hidden="true">{['▦','＋','☰'][i]}</span>{link}</button>)}</nav>
      <footer>DEPLOYMENT INTELLIGENCE</footer>
    </aside>
    <main aria-busy={busy}>
      <header className="row"><div><small>WORKSPACE / RELEASES</small><h1>{page}</h1></div>
        {listing && <button disabled={busy} className="primary" onClick={()=>go(create)}>＋ New assessment</button>}</header>
      {message && <div role="status">{message}</div>}
      {error && <div role="alert">{error} {listing && <button onClick={()=>go(page)}>Refresh</button>}</div>}
      {((listing && !data && !error) || busy) && <p role="status">Working…</p>}
      {stats && <div className="cards">{[['Total releases',stats.total],['Average risk',stats.average == null ? '—' : stats.average+' / 100'],['GO',stats.counts.GO],['CAUTION',stats.counts.CAUTION],['NO-GO',stats.counts['NO-GO']]].map(([label,value])=>
        <div key={label} className="card"><small>{label}</small><strong>{value}</strong></div>)}</div>}
      {listing && data && <div inert={busy}><History rows={data.rows} open={open} recent={page===home} all={()=>go(historyPage)}/></div>}
      {page===details && <Details item={item} edit={()=>go(edit)} remove={remove} busy={busy}/>}
      {(page===edit || page===create) && <Assessment key={page} item={page===edit ? item : null} save={save} cancel={()=>go(page===edit ? details : home)} busy={busy}/>}
    </main>
  </div>
}
