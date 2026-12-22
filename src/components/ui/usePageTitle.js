import { useEffect } from 'react';
import { site } from '../../config/site';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${site.name}` : `${site.name} — Intelligence in full spectrum`;
  }, [title]);
}
