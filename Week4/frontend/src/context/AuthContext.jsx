import { createContext, useContext, useEffect, useState } from 'react'
import { read, write } from '../utils/storage.js'
import { api } from '../utils/api.js'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (read('hh_token', null) ? read('hh_user', null) : null))
  const [applications, setApplications] = useState([])

  const startSession = ({ token, user }) => {
    write('hh_token', token)
    write('hh_user', user)
    setUser(user)
  }

  const logout = () => {
    write('hh_token', null)
    write('hh_user', null)
    setUser(null)
    setApplications([])
  }

  // Confirms the saved session and loads a seeker's applications
  useEffect(() => {
    if (!user) return
    let active = true
    api(user.role === 'seeker' ? '/applications' : '/auth/me')
      .then((data) => active && user.role === 'seeker' && setApplications(data))
      .catch((e) => active && e.status === 401 && logout())
    return () => { active = false }
  }, [user])

  // login and register return an error message, or '' on success
  const send = async (path, body) => {
    try {
      startSession(await api(path, { method: 'POST', body }))
      return ''
    } catch (e) {
      return e.message
    }
  }
  const login = (email, password, role) => send('/auth/login', { email, password, role })
  const register = (data) => send('/auth/register', data)

  const refreshApplications = async () => {
    const data = await api('/applications')
    setApplications(data)
    return data
  }

  const hasApplied = (jobId) => applications.some((a) => Number(a.jobId) === Number(jobId))

  const apply = async (job, resume) => {
    const body = new FormData()
    body.append('resume', resume)
    try {
      await api(`/jobs/${job.id}/applications`, { method: 'POST', body })
      setApplications(await api('/applications'))
      return ''
    } catch (e) {
      return e.message
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, applications, hasApplied, apply, refreshApplications }}>
      {children}
    </AuthContext.Provider>
  )
}
