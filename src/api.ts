const API = 'http://localhost:9080/iaem/api/v1';

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(API + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null as T;
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}

export function boolJa(val: boolean): string { return val ? 'Ja' : 'Nej'; }

export function fmtDatum(iso: string | undefined): string {
  if (!iso) return '–';
  return iso.replace('T', ' ').substring(0, 16);
}
