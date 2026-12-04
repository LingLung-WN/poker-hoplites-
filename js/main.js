
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  console.log('Poker Hoplites berhasil dimuat.');

  const playButton = document.querySelector('.play-button');

  if (playButton) {
    playButton.addEventListener('click', () => {
      console.log('Membuka halaman Poker Hoplites...');
    });
  }
});

