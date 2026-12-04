
'use strict';

const SOCKET_CONFIG = {
  serverUrl: 'https://pokerhoplites.wispbyte.app',
  autoConnect: true,
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  timeout: 20000,

  // Mulai dari polling, lalu upgrade ke WebSocket
  transports: ['polling', 'websocket']
};

let pokerSocket = null;

function connectPokerServer() {
  if (typeof io === 'undefined') {
    console.error('Socket.IO Client belum dimuat.');
    updateConnectionMessage('Library Socket.IO tidak ditemukan.');
    return null;
  }

  if (pokerSocket) {
    return pokerSocket;
  }

  updateConnectionMessage('Menghubungkan ke server permainan...');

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
    console.log('Poker Hoplites terhubung:', pokerSocket.id);
    updateConnectionMessage('Terhubung ke server permainan.');
  });

  pokerSocket.on('disconnect', (reason) => {
    console.log('Koneksi terputus:', reason);
    updateConnectionMessage('Koneksi terputus. Menghubungkan kembali...');
  });

  pokerSocket.on('connect_error', (error) => {
    console.error('Koneksi gagal:', error.message);
    updateConnectionMessage('Gagal terhubung: ' + error.message);
  });

  return pokerSocket;
}

function updateConnectionMessage(message) {
  const element = document.getElementById('game-message');

  if (element) {
    element.textContent = message;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  connectPokerServer();
});
