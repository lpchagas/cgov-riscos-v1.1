import { GRAPH_BASE_URL, SHAREPOINT_SITE_ID } from '@/auth/authConfig'

let tokenProvider: (() => Promise<string>) | null = null

export function configurarTokenProvider(provider: () => Promise<string>) {
  tokenProvider = provider
}

async function headers(): Promise<HeadersInit> {
  if (!tokenProvider) throw new Error('Token provider não configurado')
  const token = await tokenProvider()
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  }
}

async function get<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers: await headers() })
  if (!response.ok) {
    throw new Error(`Graph API GET ${url} falhou: ${response.status} ${response.statusText}`)
  }
  return response.json() as Promise<T>
}

async function post<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: await headers(),
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw new Error(`Graph API POST ${url} falhou: ${response.status} ${response.statusText}`)
  }
  return response.json() as Promise<T>
}

async function patch<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'PATCH',
    headers: await headers(),
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw new Error(`Graph API PATCH ${url} falhou: ${response.status} ${response.statusText}`)
  }
  return response.json() as Promise<T>
}

async function del(url: string): Promise<void> {
  const response = await fetch(url, { method: 'DELETE', headers: await headers() })
  if (!response.ok) {
    throw new Error(`Graph API DELETE ${url} falhou: ${response.status} ${response.statusText}`)
  }
}

function listaUrl(nomeListaSp: string): string {
  return `${GRAPH_BASE_URL}/sites/${SHAREPOINT_SITE_ID}/lists/${nomeListaSp}/items`
}

export const graphClient = { get, post, patch, del, listaUrl }
