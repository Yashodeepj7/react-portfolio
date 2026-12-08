import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config/api";

const memoryCache = {};

/**
 * Fetch an array resource from the backend with in-memory session caching,
 * cold-start timeout tolerance, and safe array validation.
 */
export function useFetchList(endpoint) {
  const cached = memoryCache[endpoint];
  const [data, setData] = useState(() => (Array.isArray(cached) ? cached : []));
  const [loading, setLoading] = useState(!Array.isArray(cached));
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${BACKEND_URL}${endpoint}`, { timeout: 30000 });
      if (Array.isArray(res.data)) {
        memoryCache[endpoint] = res.data;
        setData(res.data);
      } else {
        setData([]);
      }
    } catch (err) {
      console.error(`Error fetching ${endpoint}:`, err);
      setError("Server is waking up or unreachable.");
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    if (!Array.isArray(memoryCache[endpoint])) {
      load();
    }
  }, [endpoint, load]);

  return { data, loading, error, retry: load };
}
