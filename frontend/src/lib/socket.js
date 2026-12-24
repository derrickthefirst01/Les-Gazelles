import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_API_URL || undefined;

let socket = null;

export function getSocket() {
  if (!socket) {
    socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
      reconnectionDelay: 2000,
      reconnectionDelayMax: 8000,
    });
  }
  return socket;
}

export function subscribeToPhotoChanges(handler) {
  const instance = getSocket();
  instance.on('photos:changed', handler);
  return () => instance.off('photos:changed', handler);
}
