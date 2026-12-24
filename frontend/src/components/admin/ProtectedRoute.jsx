import { useEffect, useState } from 'react';
import { isSessionValid } from '../../lib/auth';

export default function ProtectedRoute({ children }) {
  const [authorised] = useState(() => isSessionValid());

  useEffect(() => {
    if (!authorised) {
      window.location.replace('/admin/');
    }
  }, [authorised]);

  if (!authorised) return null;
  return children;
}
