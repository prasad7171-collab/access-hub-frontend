import { useState, useCallback, useEffect } from 'react';
import { useAuth } from '@/auth/AuthProvider';

const STORAGE_PREFIX = 'hub-ai:avatar:';

// Module-level listeners so all hook instances stay in sync
const listeners = new Set<(url: string | null) => void>();

function notifyListeners(url: string | null) {
  listeners.forEach((fn) => fn(url));
}

/**
 * Persist and share a user's avatar URL via localStorage.
 * Keyed by Keycloak `sub` so each user has their own avatar.
 * All hook instances within the same tab stay in sync via an internal event bus.
 */
export function useAvatar() {
  const { user } = useAuth();
  const storageKey = user?.sub ? `${STORAGE_PREFIX}${user.sub}` : null;

  const [avatarUrl, setAvatarUrlState] = useState<string | null>(() => {
    if (!storageKey) return null;
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  });

  // Subscribe to updates from other hook instances in the same tab
  useEffect(() => {
    const handler = (url: string | null) => setAvatarUrlState(url);
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, []);

  const setAvatarUrl = useCallback(
    (url: string | null) => {
      setAvatarUrlState(url);
      if (!storageKey) return;
      try {
        if (url) {
          localStorage.setItem(storageKey, url);
        } else {
          localStorage.removeItem(storageKey);
        }
      } catch {
        // localStorage quota exceeded or unavailable
      }
      // Notify all other hook instances in the same tab
      notifyListeners(url);
    },
    [storageKey],
  );

  return { avatarUrl, setAvatarUrl };
}
