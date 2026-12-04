
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const playerNameInput = document.getElementById('player-name');
  const maxPlayersInput = document.getElementById('max-players');

  const createButton = document.getElementById('create-room');
  const refreshButton = document.getElementById('refresh-rooms');
  const startButton = document.getElementById('start-game');
  const leaveButton = document.getElementById('leave-room');

  const roomList = document.getElementById('room-list');
  const gameMessage = document.getElementById('game-message');

  const myRoom = document.getElementById('my-room');
  const roomIdElement = document.getElementById('current-room-id');
  const roomStatusElement = document.getElementById('current-room-status');
  const roomCountElement = document.getElementById('current-room-count');
  const roomPlayersElement = document.getElementById('current-room-players');

  let currentRoomId = null;
  let currentRoom = null;

  function message(text) {
    if (gameMessage) {
      gameMessage.textContent = text;
    }
  }

  function getPlayerName() {
    const name = playerNameInput.value.trim();

    if (!name) {
      message('Masukkan nama pemain terlebih dahulu.');
      playerNameInput.focus();
      return null;
    }

    return name.slice(0, 18);
  }

  function updateButtons() {
    const connected = pokerSocket && pokerSocket.connected;
    const inRoom = Boolean(currentRoomId);

    createButton.disabled = !connected || inRoom;
    refreshButton.disabled = !connected;
    leaveButton.disabled = !connected || !inRoom;

    if (currentRoom) {
      const isHost = currentRoom.host === pokerSocket.id;
      const isWaiting = currentRoom.status === 'waiting';
      const enoughPlayers = currentRoom.playerCount >= 2;

      startButton.hidden = !isHost;
      startButton.disabled =
        !connected || !isWaiting || !enoughPlayers;
    } else {
      startButton.hidden = true;
      startButton.disabled = true;
    }
  }

  function showRoom(room) {
    if (!room) return;

    currentRoom = room;
    currentRoomId = room.id;

    myRoom.hidden = false;

    roomIdElement.textContent = room.id;

    roomStatusElement.textContent =
      room.status === 'waiting'
        ? 'Menunggu pemain'
        : room.status === 'playing'
          ? 'Sedang bermain'
          : room.status;

    roomCountElement.textContent =
      `${room.playerCount}/${room.maxPlayers}`;

    roomPlayersElement.replaceChildren();

    room.players.forEach((player, index) => {
      const item = document.createElement('p');

      item.textContent =
        `${index + 1}. ${player.name}` +
        (player.isHost ? ' (HOST)' : '');

      roomPlayersElement.appendChild(item);
    });

    if (room.status === 'playing') {
      message('Permainan telah dimulai!');
    }

    updateButtons();
  }

  function clearRoom() {
    currentRoomId = null;
    currentRoom = null;

    myRoom.hidden = true;
    roomPlayersElement.replaceChildren();

    updateButtons();
  }

  function renderRooms(rooms) {
    roomList.replaceChildren();

    if (!Array.isArray(rooms) || rooms.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'Belum ada meja tersedia.';
      roomList.appendChild(empty);
      return;
    }

    rooms.forEach(room => {
      const card = document.createElement('div');
      card.className = 'room-card';

      const info = document.createElement('div');

      const title = document.createElement('strong');
      title.textContent = `Meja ${room.id}`;

      const details = document.createElement('p');
      details.textContent =
        `${room.playerCount}/${room.maxPlayers} pemain`;

      info.append(title, details);

      const joinButton = document.createElement('button');
      joinButton.textContent = 'GABUNG';

      joinButton.disabled =
        Boolean(currentRoomId) ||
        room.playerCount >= room.maxPlayers;

      joinButton.addEventListener('click', () => {
        joinRoom(room.id);
      });

      card.append(info, joinButton);
      roomList.appendChild(card);
    });
  }

  function requestRoomList() {
    if (!pokerSocket || !pokerSocket.connected) return;

    pokerSocket.emit('room:list', response => {
      if (response && response.success) {
        renderRooms(response.rooms);
      }
    });
  }

  function createRoom() {
    const playerName = getPlayerName();
    if (!playerName) return;

    pokerSocket.emit('room:create', {
      playerName,
      maxPlayers: Number(maxPlayersInput.value)
    }, response => {
      if (!response || !response.success) {
        message(response?.message || 'Gagal membuat meja.');
        return;
      }

      showRoom(response.room);
      message(response.message);
      requestRoomList();
    });
  }

  function joinRoom(roomId) {
    const playerName = getPlayerName();
    if (!playerName) return;

    pokerSocket.emit('room:join', {
      roomId,
      playerName
    }, response => {
      if (!response || !response.success) {
        message(response?.message || 'Gagal bergabung.');
        return;
      }

      showRoom(response.room);
      message(response.message);
      requestRoomList();
    });
  }

  function startGame() {
    if (!currentRoomId || !pokerSocket || !pokerSocket.connected) {
      return;
    }

    startButton.disabled = true;
    message('Memulai permainan...');

    pokerSocket.emit('room:start', response => {
      if (!response || !response.success) {
        message(response?.message || 'Gagal memulai permainan.');
        updateButtons();
        return;
      }

      showRoom(response.room);
      message(response.message);
      requestRoomList();
    });
  }

  function leaveRoom() {
    pokerSocket.emit('room:leave', response => {
      if (!response || !response.success) {
        message(response?.message || 'Gagal keluar dari meja.');
        return;
      }

      clearRoom();

      message(response.message);
      requestRoomList();
    });
  }

  createButton.addEventListener('click', createRoom);
  refreshButton.addEventListener('click', requestRoomList);
  startButton.addEventListener('click', startGame);
  leaveButton.addEventListener('click', leaveRoom);

  pokerSocket.on('connect', () => {
    message('Terhubung ke server permainan.');
    updateButtons();
    requestRoomList();
  });

  pokerSocket.on('disconnect', () => {
    message('Koneksi terputus. Menghubungkan kembali...');
    updateButtons();
  });

  pokerSocket.on('rooms:update', renderRooms);

  pokerSocket.on('room:update', room => {
    if (room.id === currentRoomId) {
      showRoom(room);
    }

    requestRoomList();
  });

  pokerSocket.on('room:closed', data => {
    if (data.roomId === currentRoomId) {
      clearRoom();
      message('Meja telah ditutup.');
    }

    requestRoomList();
  });

  if (pokerSocket && pokerSocket.connected) {
    message('Terhubung ke server permainan.');
    updateButtons();
    requestRoomList();
  } else {
    message('Menghubungkan ke server permainan...');
    updateButtons();
  }
});
