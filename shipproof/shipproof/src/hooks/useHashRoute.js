import { useEffect, useState } from 'react';

// Plain #name routing so views are linkable and work inside sandboxed hosts.
export default function useHashRoute(routes, fallback) {
  const read = () => {
    const h = window.location.hash.slice(1);
    return routes.includes(h) ? h : fallback;
  };
  const [route, setRoute] = useState(read);

  useEffect(() => {
    const onHash = () => setRoute(read());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (r) => {
    window.location.hash = r;
    setRoute(r);
  };
  return [route, go];
}
