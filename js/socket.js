
'use strict';

// Konfigurasi koneksi server Poker Hoplites
const SOCKET_CONFIG = {
  serverUrl: '',
  autoConnect: false,
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  timeout: 10000
};

let pokerSocket = null;

function connectPokerServer() {
  if (typeof io === 'undefined') {
    console.error('Socket.IO belum dimuat.');
    return null;
  }

  if (!SOCKET_CONFIG.serverUrl) {
    console.warn('Alamat server poker belum dikonfigurasi.');
    return null;
  }

  if (pokerSocket?.connected) {
    return pokerSocket;
  }

  pokerSocket = io(SOCKET_CONFIG.serverUrl, {
    reconnection: SOCKET_CONFIG.reconnection,
    reconnectionAttempts: SOCKET_CONFIG.reconnectionAttempts,
    reconnectionDelay: SOCKET_CONFIG.reconnectionDelay,
    reconnectionDelayMax: SOCKET_CONFIG.reconnectionDelayMax,
    timeout: SOCKET_CONFIG.timeout
  });

  pokerSocket.on('connect', () => {
    console.log('Terhubung ke server Poker Hoplites.');
  });

  pokerSocket.on('disconnect', (reason) => {
    console.log('Koneksi terputus:', reason);
  });

  pokerSocket.on('connect_error', (error) => {
    console.error('Gagal terhubung:', error.message);
  });

  return pokerSocket;
}

