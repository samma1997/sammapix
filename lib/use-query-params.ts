"use client";

import { useEffect, useState } from "react";

/**
 * Like next/navigation's useSearchParams, but safe on prerendered pages: the
 * first render is always empty (same as the server HTML) and the real query
 * arrives right after hydration. useSearchParams would instead push the whole
 * surrounding block out of the static HTML, hiding it from search engines.
 */
export function useQueryParams(): URLSearchParams {
  const [params, setParams] = useState(() => new URLSearchParams());
  useEffect(() => {
    if (window.location.search) setParams(new URLSearchParams(window.location.search));
  }, []);
  return params;
}
