import { useEffect } from 'react';

export default function StaticPage({ html, onMount }) {
  useEffect(() => {
    if (onMount) return onMount();
  }, [onMount]);

  return (
    <div
      id="top"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
