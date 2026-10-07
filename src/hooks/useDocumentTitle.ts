import { useEffect } from 'react';

export const useDocumentTitle = (title: string) => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title ? `${title} | AQUORA — Beneath the Surface` : 'AQUORA — Discover Life Beneath the Surface';
    return () => {
      document.title = prevTitle;
    };
  }, [title]);
};
