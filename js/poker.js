
'use strict';

const PokerUI = {
  elements: {},

  init() {
    this.elements = {
      pot: document.getElementById('pot'),
      playerName: document.getElementById('player-name'),
      playerBalance: document.getElementById('player-balance'),
      message: document.getElementById('game-message'),
      actions: document.querySelectorAll('.game-actions button')
    };

    this.setMessage('Menunggu koneksi server...');
    this.setPlayer('Pemain', '--');
    this.setPot(0);

    console.log('Poker Hoplites UI siap.');
  },

  setMessage(message) {
    if (this.elements.message) {
      this.elements.message.textContent = message;
    }
  },

  setPlayer(name, balance) {
    if (this.elements.playerName) {
      this.elements.playerName.textContent = name;
    }

    if (this.elements.playerBalance) {
      this.elements.playerBalance.textContent = `Saldo: ${balance}`;
    }
  },

  setPot(amount) {
    if (this.elements.pot) {
      this.elements.pot.textContent =
        `POT: ${Number(amount).toLocaleString('id-ID')}`;
    }
  },

  setActionsEnabled(enabled) {
    this.elements.actions.forEach((button) => {
      button.disabled = !enabled;
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  PokerUI.init();
});
