const tileSize = 40;
const map = [
  "##########",
  "#........#",
  "#.####...#",
  "#.#..#...#",
  "#.#..#...#",
  "#.#..#####",
  "#.#......#",
  "#.######.#",
  "#........#",
  "##########"
];

let canvas;
let ctx;
let messageEl;

if (typeof document !== 'undefined') {
  canvas = document.getElementById('game');
  ctx = canvas.getContext('2d');
  messageEl = document.getElementById('message');
  draw();
  document.addEventListener('keydown', movePlayer);
}

let player = { x: 1, y: 1 };
let enemy = { x: 8, y: 8 };
let treasure = { x: 8, y: 1 };

function movePlayer(e) {
  const dir = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0]
  }[e.key];
  if (!dir) return;
  const nx = player.x + dir[0];
  const ny = player.y + dir[1];
  if (canMove(nx, ny)) {
    player.x = nx;
    player.y = ny;
  }
  enemyMove();
  checkGame();
  draw();
}

function canMove(x, y) {
  return map[y][x] !== '#';
}

function enemyMove() {
  const dirs = [
    [0, 1], [0, -1], [1, 0], [-1, 0]
  ];
  const options = dirs
    .map(d => ({ x: enemy.x + d[0], y: enemy.y + d[1] }))
    .filter(p => canMove(p.x, p.y));
  if (options.length) {
    const move = options[Math.floor(Math.random() * options.length)];
    enemy.x = move.x;
    enemy.y = move.y;
  }
}

function checkGame() {
  if (player.x === enemy.x && player.y === enemy.y) {
    if (messageEl) messageEl.textContent = 'You were caught!';
    if (typeof document !== 'undefined') {
      document.removeEventListener('keydown', movePlayer);
    }
    return 'caught';
  } else if (player.x === treasure.x && player.y === treasure.y) {
    if (messageEl) messageEl.textContent = 'You found the treasure!';
    if (typeof document !== 'undefined') {
      document.removeEventListener('keydown', movePlayer);
    }
    return 'win';
  }
  return '';
}

function draw() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      ctx.fillStyle = map[y][x] === '#' ? '#444' : '#222';
      ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);
    }
  }
  // treasure
  ctx.fillStyle = 'gold';
  ctx.fillRect(treasure.x * tileSize + 10, treasure.y * tileSize + 10, tileSize - 20, tileSize - 20);
  // enemy
  ctx.fillStyle = 'red';
  ctx.fillRect(enemy.x * tileSize + 5, enemy.y * tileSize + 5, tileSize - 10, tileSize - 10);
  // player
  ctx.fillStyle = 'white';
  ctx.fillRect(player.x * tileSize + 5, player.y * tileSize + 5, tileSize - 10, tileSize - 10);
}

if (typeof module !== 'undefined') {
  module.exports = { tileSize, map, canMove, enemyMove, checkGame, player, enemy, treasure };
}
