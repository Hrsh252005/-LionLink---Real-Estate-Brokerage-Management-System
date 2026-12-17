import { useEffect } from 'react';
import { jwtHelper } from './jwtHelper';

export function LoginGuard({ children, onRedirect }) {
  const isAuthed = jwtHelper.isAuthenticated();

  useEffect(() => {
    if (!isAuthed) {
      const returnPath = encodeURIComponent(window.location.pathname + window.location.search);
      if (onRedirect) {
        onRedirect(`/login?next=${returnPath}`);
      } else {
        window.location.href = `/login?next=${returnPath}`;
      }
    }
  }, [isAuthed, onRedirect]);

  if (!isAuthed) return null;
  return children;
}