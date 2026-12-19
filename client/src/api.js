const base = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api').replace(/\/$/, '')

export async function api(path, options = {}) {
  let response
  try {
    response = await fetch(base + path, {
      ...options,
      headers: options.body ? { 'Content-Type': 'application/json' } : {},
      signal: options.signal ? AbortSignal.any([options.signal, AbortSignal.timeout(15000)]) : AbortSignal.timeout(15000),
    })
  } catch {
    throw new Error('Cannot reach ReleaseGuard. Check the API address and MongoDB connection.')
  }
  if (response.status === 204) return null
  const data = await response.json().catch(()=>null)
  if (!response.ok || !data) throw new Error(data?.error || 'Unexpected API response ('+response.status+').')
  return data
}
