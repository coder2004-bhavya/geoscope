import { useEffect, useState, useRef, useCallback } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

let socket = null;

function getSocket() {
  if (!socket) {
    socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 2000,
    });
  }
  return socket;
}

export function useSocket() {
  const [connected, setConnected] = useState(false);
  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = getSocket();
    const s = socketRef.current;

    s.on('connect', () => setConnected(true));
    s.on('disconnect', () => setConnected(false));

    return () => {
      s.off('connect');
      s.off('disconnect');
    };
  }, []);

  const on = useCallback((event, handler) => {
    const s = getSocket();
    s.on(event, handler);
    return () => s.off(event, handler);
  }, []);

  return { socket: socketRef.current, connected, on };
}

export function useLiveEvents(maxEvents = 50) {
  const [events, setEvents] = useState([]);
  const { on, connected } = useSocket();

  useEffect(() => {
    const cleanup1 = on('live:event', (event) => {
      setEvents(prev => [event, ...prev].slice(0, maxEvents));
    });
    const cleanup2 = on('live:breaking', (event) => {
      setEvents(prev => [event, ...prev].slice(0, maxEvents));
    });
    return () => { cleanup1(); cleanup2(); };
  }, [on, maxEvents]);

  return { events, connected };
}

export function useLiveStats() {
  const [stats, setStats] = useState(null);
  const { on, connected } = useSocket();

  useEffect(() => {
    const cleanup = on('live:stats', (data) => setStats(data));
    return cleanup;
  }, [on]);

  return { stats, connected };
}

export function useLiveConflicts() {
  const [updates, setUpdates] = useState([]);
  const { on, connected } = useSocket();

  useEffect(() => {
    const cleanup = on('live:conflict-update', (update) => {
      setUpdates(prev => [update, ...prev].slice(0, 20));
    });
    return cleanup;
  }, [on]);

  return { updates, connected };
}
