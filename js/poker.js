

<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#101820">
  <title>Meja Poker - Hoplites</title>
  <link rel="stylesheet" href="css/main.css">
  <link rel="stylesheet" href="css/poker.css">
</head>
<body>

  <header class="topbar">
    <h1>POKER HOPLITES</h1>
    <a href="index.html" class="back-button">KEMBALI</a>
  </header>

  <main class="poker-container">

    <section class="game-header">
      <h2>Texas Hold'em</h2>
      <p>Meja permainan online</p>
    </section>

    <section class="poker-table">

      <div class="table-info">
        <span>BLIND 10 / 20</span>
        <span id="pot">POT: 0</span>
      </div>

      <div class="opponents">
        <div class="player">
          <div class="avatar">?</div>
          <strong>Menunggu pemain</strong>
          <span>0 chip</span>
        </div>

        <div class="player">
          <div class="avatar">?</div>
          <strong>Menunggu pemain</strong>
          <span>0 chip</span>
        </div>
      </div>

      <div class="community-cards">
        <div class="card">?</div>
        <div class="card">?</div>
        <div class="card">?</div>
        <div class="card">?</div>
        <div class="card">?</div>
      </div>

      <div class="my-player">
        <div class="my-cards">
          <div class="card">?</div>
          <div class="card">?</div>
        </div>

        <strong id="player-name">Pemain</strong>
        <span id="player-balance">Saldo: --</span>
      </div>

      <div class="game-actions">
        <button disabled>FOLD</button>
        <button disabled>CHECK</button>
        <button disabled>CALL</button>
        <button disabled>RAISE</button>
      </div>

      <p class="game-message" id="game-message">
        Menghubungkan ke server permainan...
      </p>

    </section>

  </main>

  <script src="js/socket.js"></script>
  <script src="js/poker.js"></script>
</body>
</html>
  
