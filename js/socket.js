
'use strict';

// Konfigurasi server Poker Hoplites
const SOCKET_CONFIG = {
  serverUrl: 'http://78.154.103.27:14661',
  autoConnect: true,
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  timeout: 10000,
  transports: ['websocket', 'polling']
};

let pokerSocket = null;

function connectPokerServer() {
  if (typeof io === 'undefined') {
    console.error('Socket.IO Client belum dimuat.');
    updateConnectionMessage('Library Socket.IO tidak ditemukan.');
    return null;
  }

  if (pokerSocket?.connected) {
    return pokerSocket;
  }

  if (pokerSocket) {
    return pokerSocket;
  }

  pokerSocket = io(SOCKET_CONFIG.serverUrl, {
    autoConnect: SOCKET_CONFIG.autoConnect,
    reconnection: SOCKET_CONFIG.reconnection,
    reconnectionAttempts: SOCKET_CONFIG.reconnectionAttempts,
    reconnectionDelay: SOCKET_CONFIG.reconnectionDelay,
    reconnectionDelayMax: SOCKET_CONFIG.reconnectionDelayMax,
    timeout: SOCKET_CONFIG.timeout,
    transports: SOCKET_CONFIG.transports
  });

  pokerSocket.on('connect', () => {
    console.log(
      'Terhubung ke server Poker Hoplites:',
      pokerSocket.id
    );

    updateConnectionMessage('Terhubung ke server permainan.');
  });

  pokerSocket.on('disconnect', (reason) => {
    console.log('Koneksi terputus:', reason);
    updateConnectionMessage('Koneksi terputus. Mencoba menghubungkan kembali...');
  });

  pokerSocket.on('connect_error', (error) => {
    console.error('Gagal terhubung:', error.message);
    updateConnectionMessage('Gagal terhubung ke server permainan.');
  });

  return pokerSocket;
}

function updateConnectionMessage(message) {
  const element = document.getElementById('game-message');

  if (element) {
    element.textContent = message;
  }
}

// Hubungkan otomatis setelah halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
  connectPokerServer();
});
