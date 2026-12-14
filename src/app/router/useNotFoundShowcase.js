import { useEffect, useState } from 'react';
import { SOLARIS_FAVICON_SVG } from './favicon';

const FAVICON_URL = `data:image/svg+xml;utf8,${encodeURIComponent(SOLARIS_FAVICON_SVG)}`;

/**
 * Manages the active 404 variant and language, syncs the document title and
 * favicon, and wires the keyboard shortcuts used by the showcase.
 */
export function useNotFoundShowcase(initialPage = 1) {
  const [activePage, setActivePage] = useState(initialPage);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.title =
      lang === 'ar'
        ? 'Solaris Education | 404 الصفحة غير موجودة'
        : 'Solaris Education | 404 Page Not Found';

    let iconLink = document.querySelector("link[rel~='icon']");
    if (!iconLink) {
      iconLink = document.createElement('link');
      iconLink.rel = 'icon';
      document.head.appendChild(iconLink);
    }
    iconLink.type = 'image/svg+xml';
    iconLink.href = FAVICON_URL;
  }, [lang]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '1') setActivePage(1);
      if (e.key === '2') setActivePage(2);
      if (e.key === '3') setActivePage(3);
      if (e.key === '4') setActivePage(4);
      if (e.key === 'ArrowRight') {
        setActivePage((prev) => (prev === 4 ? 1 : prev + 1));
      }
      if (e.key === 'ArrowLeft') {
        setActivePage((prev) => (prev === 1 ? 4 : prev - 1));
      }
      const k = e.key.toLowerCase();
      if (k === 'a' || k === 'l' || k === '0' || k === 'ش' || k === 'م' || k === 'ع') {
        setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return { activePage, lang };
}
