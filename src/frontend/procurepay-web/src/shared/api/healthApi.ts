import { getJson } from './apiClient'

export type HealthResponse = {
  status: string
}

export function getHealth() {
  return getJson<HealthResponse>('/health')
}
