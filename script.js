const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 400;

const box = 20; // grid size
let score = 0;

// Snake body (array of coordinates)
let snake = [{ x: 9 * box, y: 10 * box }];

// Food position
let food = {
  x: Math.floor(Math.random() * (canvas.width/box)) * box,
  y: Math.floor(Math.random() * (canvas.height/box)) * box
};

// Direction
let d;
document.addEventListener("keydown", direction);

function direction(event) {
  if (event.key === "ArrowLeft" && d !== "RIGHT") {
    d = "LEFT";
  } else if (event.key === "ArrowUp" && d !== "DOWN") {
    d = "UP";
  } else if (event.key === "ArrowRight" && d !== "LEFT") {
    d = "RIGHT";
  } else if (event.key === "ArrowDown" && d !== "UP") {
    d = "DOWN";
  }
}

// Game loop
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = (i === 0) ? "lime" : "green";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);

    ctx.strokeStyle = "#111";
    ctx.strokeRect(snake[i].x, snake[i].y, box, box);
  }

  // Draw food
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  // Snake movement
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (d === "LEFT") snakeX -= box;
  if (d === "UP") snakeY -= box;
  if (d === "RIGHT") snakeX += box;
  if (d === "DOWN") snakeY += box;

  // Check if food eaten
  if (snakeX === food.x && snakeY === food.y) {
    score++;
    document.getElementById("score").textContent = "Score: " + score;

    food = {
      x: Math.floor(Math.random() * (canvas.width/box)) * box,
      y: Math.floor(Math.random() * (canvas.height/box)) * box
    };
  } else {
    snake.pop(); // remove tail
  }

  // New head
  const newHead = { x: snakeX, y: snakeY };

  // Game over conditions
  if (
    snakeX < 0 || snakeY < 0 || 
    snakeX >= canvas.width || snakeY >= canvas.height ||
    collision(newHead, snake)
  ) {
    clearInterval(game);
    alert("💀 Game Over! Final Score: " + score);
  }

  snake.unshift(newHead);
}

function collision(head, array) {
  for (let i = 0; i < array.length; i++) {
    if (head.x === array[i].x && head.y === array[i].y) {
      return true;
    }
  }
  return false;
}

let game = setInterval(draw, 100);
// ...existing code...

document.getElementById("restartBtn").addEventListener("click", restartGame);

function restartGame() {
  // Reset game state
  score = 0;
  document.getElementById("score").textContent = "Score: " + score;
  snake = [{ x: 9 * box, y: 10 * box }];
  d = undefined;
  food = {
    x: Math.floor(Math.random() * (canvas.width/box)) * box,
    y: Math.floor(Math.random() * (canvas.height/box)) * box
  };
  clearInterval(game);
  game = setInterval(draw, 100);
}
