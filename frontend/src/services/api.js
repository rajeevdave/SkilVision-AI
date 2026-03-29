import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || '/api'
const client = axios.create({ baseURL: BASE, timeout: 45000 })

client.interceptors.request.use(cfg => {
  const tok = sessionStorage.getItem('sv_session')
  if (tok) cfg.headers['X-Session-Token'] = tok
  return cfg
})
client.interceptors.response.use(
  r => r.data,
  e => Promise.reject(new Error(e.response?.data?.detail || e.message || 'Request failed'))
)

export const analyzeImage = (blob, userId = null) => {
  const form = new FormData()
  form.append('image', blob, 'capture.jpg')
  if (userId) form.append('user_id', userId)
  return client.post('/analyze', form)
}
export const fetchHistory  = (userId, limit = 30) => client.get(`/history/${userId}`, { params: { limit } })
export const createSession = ()                   => client.post('/users/session')
export const healthCheck   = ()                   => client.get('/health')
export default client
