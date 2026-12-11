import { useEffect } from 'react';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} - Apple Store` : 'Apple Store';
  }, [title]);
}
