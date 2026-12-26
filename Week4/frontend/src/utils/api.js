import { useEffect, useState } from 'react'
import { read } from './storage.js'

export async function api(path, { method = 'GET', body, blob } = {}) {
  const token = read('hh_token', null)
  const isForm = body instanceof FormData
  const res = await fetch(`/api${path}`, {
    method,
    headers: { ...(token && { Authorization: `Bearer ${token}` }), ...(body && !isForm && { 'Content-Type': 'application/json' }) },
    body: isForm ? body : body && JSON.stringify(body),
  }).catch(() => { throw new Error('Cannot reach the server. Is the backend running?') })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw Object.assign(new Error(data.error || 'Cannot reach the server.'), { status: res.status })
  }
  if (blob) return res.blob()
  return res.status === 204 ? null : res.json()
}

// data stays null while loading
export function useApi(path) {
  const [state, setState] = useState({ data: null, error: '' })
  const [version, setVersion] = useState(0)
  useEffect(() => {
    let active = true
    api(path)
      .then((data) => active && setState({ data, error: '' }))
      .catch((e) => active && setState({ data: null, error: e.message }))
    return () => { active = false }
  }, [path, version])
  return { ...state, reload: () => setVersion((v) => v + 1) }
}
