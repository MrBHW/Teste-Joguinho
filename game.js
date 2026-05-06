const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 400;

// Player
const player = {
  x: 50,
  y: 300,
  w: 30,
  h: 30,
  dy: 0,
  jumping: false
};

// Controls
let keys = {};
document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

// Enemies
let enemies = [
  {x: 400, y: 320, w: 30, h: 30, dx: -2}
];

// Stars
let stars = [
  {x: 200, y: 250, w: 20, h: 20},
  {x: 600, y: 200, w: 20, h: 20}
];

let score = 0;

// Gravity
const gravity = 0.5;

// Game Loop
function update() {
  if (keys["ArrowRight"]) player.x += 4;
  if (keys["ArrowLeft"]) player.x -= 4;

  if (keys[" "] && !player.jumping) {
    player.dy = -10;
    player.jumping = true;
  }

  player.dy += gravity;
  player.y += player.dy;

  if (player.y > 300) {
    player.y = 300;
    player.jumping = false;
  }

  enemies.forEach(e => {
    e.x += e.dx;
    if (e.x < 0 || e.x > canvas.width - e.w) e.dx *= -1;

    if (collide(player, e)) {
      alert("Game Over!");
      location.reload();
    }
  });

  stars = stars.filter(s => {
    if (collide(player, s)) {
      score++;
      return false;
    }
    return true;
  });
}

function collide(a, b) {
  return a.x < b.x + b.w &&
         a.x + a.w > b.x &&
         a.y < b.y + b.h &&
         a.y + a.h > b.y;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "green";
  ctx.fillRect(0, 350, canvas.width, 50);

  ctx.fillStyle = "red";
  ctx.fillRect(player.x, player.y, player.w, player.h);

  ctx.fillStyle = "black";
  enemies.forEach(e => ctx.fillRect(e.x, e.y, e.w, e.h));

  ctx.fillStyle = "yellow";
  stars.forEach(s => ctx.fillRect(s.x, s.y, s.w, s.h));

  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 25);
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();