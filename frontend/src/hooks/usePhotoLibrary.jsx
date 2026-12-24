import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { photoApi } from '../lib/api';
import { subscribeToPhotoChanges } from '../lib/socket';

const PhotoLibraryContext = createContext(null);
const REFRESH_AFTER_MS = 30000;

export function PhotoLibraryProvider({ children }) {
  const [photos, setPhotos] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);
  const [liveEvent, setLiveEvent] = useState(null);
  const inFlight = useRef(false);
  const lastFetchedAt = useRef(0);
  const liveTimer = useRef(null);

  const load = useCallback(async ({ silent = false } = {}) => {
    if (inFlight.current) return;
    inFlight.current = true;
    if (!silent) {
      setStatus((current) => (current === 'ready' ? current : 'loading'));
      setError('');
    }

    try {
      const data = await photoApi.list(60);
      setPhotos(Array.isArray(data?.photos) ? data.photos : []);
      lastFetchedAt.current = Date.now();
      setLastUpdated(new Date());
      setStatus('ready');
      setError('');
    } catch (requestError) {
      if (!silent) {
        setError(requestError.message || 'The photo library could not be loaded.');
        setStatus('error');
      }
    } finally {
      inFlight.current = false;
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const unsubscribe = subscribeToPhotoChanges((event) => {
      setLiveEvent(event);
      load({ silent: true });
      window.clearTimeout(liveTimer.current);
      liveTimer.current = window.setTimeout(() => setLiveEvent(null), 6000);
    });

    return () => {
      unsubscribe();
      window.clearTimeout(liveTimer.current);
    };
  }, [load]);

  useEffect(() => {
    const handleFocus = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastFetchedAt.current > REFRESH_AFTER_MS) {
        load({ silent: true });
      }
    };
    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleFocus);
    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleFocus);
    };
  }, [load]);

  const refresh = useCallback(() => load({ silent: false }), [load]);

  const value = useMemo(
    () => ({
      photos,
      status,
      error,
      lastUpdated,
      liveEvent,
      refresh,
      demoCount: photos.filter((photo) => photo.isDemo).length,
      categories: Array.from(new Set(photos.map((photo) => photo.category))),
    }),
    [photos, status, error, lastUpdated, liveEvent, refresh]
  );

  return <PhotoLibraryContext.Provider value={value}>{children}</PhotoLibraryContext.Provider>;
}

export function usePhotoLibrary() {
  const context = useContext(PhotoLibraryContext);
  if (!context) {
    throw new Error('usePhotoLibrary must be used inside PhotoLibraryProvider.');
  }
  return context;
}
