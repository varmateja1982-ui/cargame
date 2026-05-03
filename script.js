let gameArea = document.getElementById("gameArea");
let player = document.getElementById("player");
let scoreDisplay = document.getElementById("score");

let keys = { ArrowLeft: false, ArrowRight: false };
let score = 0;
let gameRunning = true;

// Controls
document.addEventListener("keydown", e => {
  if (e.key in keys) keys[e.key] = true;
});
document.addEventListener("keyup", e => {
  if (e.key in keys) keys[e.key] = false;
});

// Create road lines
for (let i = 0; i < 5; i++) {
  let line = document.createElement("div");
  line.classList.add("line");
  line.style.top = (i * 150) + "px";
  gameArea.appendChild(line);
}

// Create enemy cars
for (let i = 0; i < 3; i++) {
  let enemy = document.createElement("div");
  enemy.classList.add("enemy");
  enemy.style.left = Math.floor(Math.random() * 250) + "px";
  enemy.style.top = (i * -200) + "px";
  gameArea.appendChild(enemy);
}

// Game loop
function gameLoop() {
  if (!gameRunning) return;

  let playerLeft = player.offsetLeft;

  if (keys.ArrowLeft && playerLeft > 0) {
    player.style.left = playerLeft - 5 + "px";
  }
  if (keys.ArrowRight && playerLeft < 250) {
    player.style.left = playerLeft + 5 + "px";
  }

  // Move lines
  document.querySelectorAll(".line").forEach(line => {
    let top = line.offsetTop + 5;
    if (top > 600) top = -100;
    line.style.top = top + "px";
  });

  // Move enemies
  document.querySelectorAll(".enemy").forEach(enemy => {
    let top = enemy.offsetTop + 5;

    if (top > 600) {
      top = -100;
      enemy.style.left = Math.floor(Math.random() * 250) + "px";
      score++;
    }

    enemy.style.top = top + "px";

    // Collision detection
    if (isCollide(player, enemy)) {
      gameRunning = false;
      alert("Game Over! Score: " + score);
      location.reload();
    }
  });

  scoreDisplay.innerText = "Score: " + score;

  requestAnimationFrame(gameLoop);
}

// Collision detection function
function isCollide(a, b) {
  let aRect = a.getBoundingClientRect();
  let bRect = b.getBoundingClientRect();

  return !(
    aRect.bottom < bRect.top ||
    aRect.top > bRect.bottom ||
    aRect.right < bRect.left ||
    aRect.left > bRect.right
  );
}

gameLoop();