import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useAuth } from './AuthContext.jsx';

// One EventSource (Server-Sent Events) connection for live updates
const LiveContext = createContext(null);

export function LiveProvider({ children }) {
  const { user } = useAuth();
  // Components register a function here (useLiveEvent); every incoming event is passed to all of them.
  // useRef keeps the same Set between renders without causing a re-render when it changes.
  const listeners = useRef(new Set());
  // 'connecting' | 'live' | 'offline' - shown as the dot in the top bar
  const [status, setStatus] = useState('connecting');

  // reconnect when the user changes so personal events reach the right user
  useEffect(() => {
    const source = new EventSource('/api/events');
    let offlineTimer;
    source.onopen = () => {
      clearTimeout(offlineTimer);
      setStatus('live');
    };
    // EventSource reconnects by itself; only show "offline" if it is still down after 4 seconds
    source.onerror = () => {
      clearTimeout(offlineTimer);
      offlineTimer = setTimeout(() => setStatus('offline'), 4000);
    };
    source.onmessage = (message) => {
      try {
        const event = JSON.parse(message.data);
        for (const listener of listeners.current) listener(event);
      } catch {}
    };
    // Cleanup: close the old connection when the user signs in/out or the app unmounts
    return () => {
      clearTimeout(offlineTimer);
      source.close();
    };
  }, [user?.id]);

  const subscribe = useCallback((listener) => {
    listeners.current.add(listener);
    return () => {
      listeners.current.delete(listener);
    };
  }, []);

  return <LiveContext.Provider value={{ status, subscribe }}>{children}</LiveContext.Provider>;
}

// Hook for components: useLiveEvent((event) => { if (event.type === 'game-updated') ... })
// The handler is kept in a ref so the subscription is made once, but always calls the newest handler.
export function useLiveEvent(handler) {
  const { subscribe } = useContext(LiveContext);
  const handlerRef = useRef(handler);
  useEffect(() => {
    handlerRef.current = handler;
  });
  useEffect(() => {
    return subscribe((event) => handlerRef.current(event));
  }, [subscribe]);
}

export function useLiveStatus() {
  return useContext(LiveContext).status;
}
