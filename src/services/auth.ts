import { apiFetch } from '@services/api'

export type LoginRequest = {
  email: string
  password: string
}

export type LoginResponse = {
  accessToken: string
}

export type RegisterRequest = {
  name: string
  email: string
  password: string
}

export async function login(data: LoginRequest) {
  return apiFetch<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data)
  })
}

export async function register(data: RegisterRequest) {
  return apiFetch<void>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data)
  })
}
