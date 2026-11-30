import { useEffect, useState } from "react";

// Custom hook: reusable data fetching with loading and error state
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // useEffect: sends the request again whenever the url changes
  useEffect(() => {
    // Fetching data: AbortController lets us cancel a request that is no longer needed
    const controller = new AbortController();
    setLoading(true);
    setError("");

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message);
        setLoading(false);
      });

    // Cleanup: cancel the request when the component unmounts or the url changes
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
