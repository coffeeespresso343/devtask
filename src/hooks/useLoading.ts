import { useEffect, useState } from "react";

export function useLoading(ms = 4500): boolean {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false));
    return () => clearTimeout(t);
  }, [ms]);

  return loading;
}
