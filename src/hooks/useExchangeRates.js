import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchLatestRates } from '../utils/exchangeApi';

export default function useExchangeRates({ refreshIntervalMs } = {}) {
  const [rates, setRates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatedAt, setUpdatedAt] = useState(null);
  const abortRef = useRef(null);

  const load = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLatestRates({ signal: controller.signal });
      const list = Array.isArray(data) ? data : data?.rates ?? [];
      setRates(list);
      setUpdatedAt(new Date());
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    return () => abortRef.current?.abort();
  }, [load]);

  useEffect(() => {
    if (!refreshIntervalMs) return undefined;
    const id = setInterval(load, refreshIntervalMs);
    return () => clearInterval(id);
  }, [load, refreshIntervalMs]);

  return { rates, loading, error, updatedAt, refresh: load };
}
