<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>RUSH</title>
  <link rel="stylesheet" href="styles.css">
  <script src="script.js" defer></script>
</head>
<body>

  <!-- Reused for title, captions, and ending -->
  <div id="titleOverlay">
    <div id="titleText">RUSH<br><small>(Click to begin)</small></div>
  </div>

  <!-- Full-screen video -->
  <video id="player" playsinline></video>
  <audio id="bgMusic" src="music01.mp3" preload="auto" loop></audio>

  <!-- Replay button -->
  <button id="replayBtn">Replay</button>

</body>
</html>
