const test = require('node:test');
const assert = require('node:assert');

function loadGame() {
  delete require.cache[require.resolve('../roguelike.js')];
  return require('../roguelike.js');
}

test('canMove identifies walls and spaces', () => {
  const game = loadGame();
  assert.strictEqual(game.canMove(0, 0), false);
  assert.strictEqual(game.canMove(1, 1), true);
});

test('enemyMove chooses a valid adjacent tile', () => {
  const game = loadGame();
  game.enemy.x = 1;
  game.enemy.y = 1;
  const origRandom = Math.random;
  Math.random = () => 0; // deterministic
  game.enemyMove();
  Math.random = origRandom;
  assert.deepStrictEqual(game.enemy, { x: 1, y: 2 });
});

test('checkGame detects caught and win states', () => {
  const game = loadGame();
  game.player.x = 1;
  game.player.y = 1;
  game.enemy.x = 1;
  game.enemy.y = 1;
  assert.strictEqual(game.checkGame(), 'caught');

  game.enemy.x = 2;
  game.enemy.y = 2;
  game.player.x = 8;
  game.player.y = 1;
  game.treasure.x = 8;
  game.treasure.y = 1;
  assert.strictEqual(game.checkGame(), 'win');
});
