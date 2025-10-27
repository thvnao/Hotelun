// variables iniciales
let highscore = 0;
let hasWon = false;

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const box = 20;

let snake = [{ x: 9 * box, y: 10 * box }];
let direction = "RIGHT";
let isGameOver = false;
let score = 0;
let gameInterval = null;

function randomFood() {
  const cols = canvas.width / box;
  const rows = canvas.height / box;
  let newFood;
  do {
    newFood = {
      x: Math.floor(Math.random() * cols) * box,
      y: Math.floor(Math.random() * rows) * box
    };
  } while (snake.some(seg => seg.x === newFood.x && seg.y === newFood.y));
  return newFood;
}

let food = randomFood();

function drawFood() {
  const centerX = food.x + box / 2;
  const centerY = food.y + box / 2;
  const radius = box / 2 - 2;

  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
  ctx.fillStyle = "#af0b0bff";
  ctx.fill();
  ctx.strokeStyle = "#a10303ff";
  ctx.stroke();

  // Tallo
  ctx.beginPath();
  ctx.moveTo(centerX, centerY - radius);
  ctx.lineTo(centerX, centerY - radius - 6);
  ctx.strokeStyle = "#228B22";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.lineWidth = 1;
}

function drawGrid() {
  const rows = canvas.height / box;
  const cols = canvas.width / box;

  ctx.strokeStyle = "#222121ff";
  ctx.lineWidth = 0.5;

  for (let i = 0; i <= rows; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * box);
    ctx.lineTo(canvas.width, i * box);
    ctx.stroke();
  }

  for (let j = 0; j <= cols; j++) {
    ctx.beginPath();
    ctx.moveTo(j * box, 0);
    ctx.lineTo(j * box, canvas.height);
    ctx.stroke();
  }
}

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
  const key = event.key;

  if (isGameOver) {
    if (hasWon) return;
    if (event.code === "Space") startGame();
    return;
  }

  if (key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  else if (key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
}

function drawSnake() {
  for (let i = 0; i < snake.length; i++) {
    const x = snake[i].x;
    const y = snake[i].y;

    if (i === 0) {
      ctx.fillStyle = "#4CAF50";
      ctx.strokeStyle = "#2E7D32";
    } else {
      ctx.fillStyle = "#76FF03";
      ctx.strokeStyle = "#558B2F";
    }

    ctx.fillRect(x, y, box, box);
    ctx.strokeRect(x, y, box, box);

    if (i === 0) {
      const eyeSize = 4;
      ctx.fillStyle = "#000000";
      ctx.beginPath();
      ctx.arc(x + box * 0.3, y + box * 0.3, eyeSize / 2, 0, 2 * Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + box * 0.7, y + box * 0.3, eyeSize / 2, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawScore();
  drawSnake();
  drawFood();
  drawGrid();

  let headX = snake[0].x;
  let headY = snake[0].y;

  if (direction === "RIGHT") headX += box;
  else if (direction === "LEFT") headX -= box;
  else if (direction === "UP") headY -= box;
  else if (direction === "DOWN") headY += box;

  const newHead = { x: headX, y: headY };

  if (headX < 0 || headX >= canvas.width || headY < 0 || headY >= canvas.height) {
    gameOver();
    return;
  }

  if (snake.some(seg => seg.x === headX && seg.y === headY)) {
    gameOver();
    return;
  }

  snake.unshift(newHead);

  if (headX === food.x && headY === food.y) {
    score++;

    if (score === 100) {
      gameWon();
      return;
    }

    food = randomFood();
  } else {
    snake.pop();
  }

  document.getElementById("score").textContent = score;

  if (score > highscore) {
    highscore = score;
    document.getElementById("highscore").textContent = highscore;
  }
}

function gameOver() {
  isGameOver = true;
  clearInterval(gameInterval);

  ctx.fillStyle = "rgba(0,0,0,0.5)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";
  ctx.font = "28px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2 - 10);

  ctx.font = "16px sans-serif";
  ctx.fillText("Presiona ESPACIO para reiniciar", canvas.width / 2, canvas.height / 2 + 20);
  ctx.textAlign = "start";
  bgMusic.pause();

}

function gameWon() {
  isGameOver = true;
  hasWon = true;
  clearInterval(gameInterval);

  ctx.fillStyle = "rgba(0,0,0,0.5)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";
  ctx.font = "28px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("¡HAS GANADO!", canvas.width / 2, canvas.height / 2 - 10);

  ctx.font = "16px sans-serif";
  ctx.fillText("Recarga la página para jugar de nuevo", canvas.width / 2, canvas.height / 2 + 20);
  ctx.textAlign = "start";
  bgMusic.pause();

}
function startGame() {
  snake = [{ x: 9 * box, y: 10 * box }];
  direction = "RIGHT";
  isGameOver = false;
  hasWon = false;
  score = 0;
  food = randomFood();

  document.getElementById("score").textContent = score;
  document.getElementById("highscore").textContent = highscore;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (gameInterval) clearInterval(gameInterval);
  gameInterval = setInterval(gameLoop, 100);

  // Reproducir música de fondo
  bgMusic.currentTime = 0;
  bgMusic.play();
}


function drawScore() {
  ctx.fillStyle = "white";
  ctx.font = "18px sans-serif";
  ctx.fillText("Score: " + score, 8, 20);
}

const bgMusic = new Audio('fondo.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.3; // puedes ajustar el volumen de 0.0 a 1.0

startGame();
