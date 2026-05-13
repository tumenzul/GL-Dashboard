const DEFAULT_BASE_URL = 'http://localhost:8000';

export const EXCHANGE_API_BASE_URL =
  (import.meta.env?.VITE_EXCHANGE_API_URL || DEFAULT_BASE_URL).replace(/\/+$/, '');

async function request(path, { signal } = {}) {
  const url = `${EXCHANGE_API_BASE_URL}${path}`;
  const res = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!res.ok) {
    throw new Error(`Exchange API ${res.status} ${res.statusText} — ${path}`);
  }
  return res.json();
}

export function fetchLatestRates(options) {
  return request('/rates/latest', options);
}

export function fetchRatesByBank(bankName, options) {
  return request(`/rates/bank/${encodeURIComponent(bankName)}`, options);
}

export function fetchRatesByDate(date, options) {
  return request(`/rates/date/${encodeURIComponent(date)}`, options);
}

export function fetchApiInfo(options) {
  return request('/', options);
}

export function fetchHealth(options) {
  return request('/health', options);
}
