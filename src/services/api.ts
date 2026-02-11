type ApiError = {
  status: number
  message: string
}

function getToken() {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('token')
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const baseURL = process.env.NEXT_PUBLIC_API_URL
  if (!baseURL) throw new Error('NEXT_PUBLIC_API_URL não definida no .env.local')

  const headers = new Headers(options.headers)

  // Só define JSON se não for FormData
  if (!(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json')
  }

  const token = getToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const res = await fetch(`${baseURL}${path}`, {
    ...options,
    headers,
  })

  // Se erro HTTP
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw {
      status: res.status,
      message: text || `Erro HTTP ${res.status}`,
    } as ApiError
  }

  // Se não tiver conteúdo (ex: 204 ou body vazio)
  if (res.status === 204) return undefined as T

  const text = await res.text().catch(() => '')
  if (!text) return undefined as T

  return JSON.parse(text) as T
}
