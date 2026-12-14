import { Page1, Page2, Page3, Page4 } from '../../features/not-found';
import { useNotFoundShowcase } from './useNotFoundShowcase';

/** Rotating 404 showcase rendered for every unmatched route. */
export function NotFoundShowcase({ initialPage = 1 }) {
  const { activePage, lang } = useNotFoundShowcase(initialPage);

  return (
    <div className={`solaris-app ${lang === 'ar' ? 'lang-ar' : 'lang-en'}`}>
      {activePage === 1 && <Page1 lang={lang} />}
      {activePage === 2 && <Page2 lang={lang} />}
      {activePage === 3 && <Page3 lang={lang} />}
      {activePage === 4 && <Page4 lang={lang} />}
    </div>
  );
}
