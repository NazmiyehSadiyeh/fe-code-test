// A custom React hook to fetch data from the Pokémon API 

import { useState, useEffect } from "react"; 

// hook to fetch data of type T
export const useFetch = <T>(fetchFunction: () => Promise<T>) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Effect to fetch data when the component mounts or fetchFunction changes
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    // Call the fetch function
    fetchFunction()
      .then((res) => {
        if (!cancelled) setData(res);
      })
      .catch((err: any) => {
        if (!cancelled) setError(err.message || "Unknown error");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [fetchFunction]); 

  return { data, loading, error };
};
