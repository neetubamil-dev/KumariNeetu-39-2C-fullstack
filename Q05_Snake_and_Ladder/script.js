const board = document.querySelector('#board');
const rollButton = document.querySelector('#roll');
const dice = document.querySelector('#dice');
const message = document.querySelector('#message');
const players = [{ pos: 1, name: 'Player 1' }, { pos: 1, name: 'Player 2' }];
const snakes = { 99: 54, 78: 42, 63: 18, 49: 25 };
const ladders = { 4: 25, 17: 69, 28: 55, 40: 70 };
let turn = 0;
let winner = null;

for (let row = 9; row >= 0; row--) {
  const cols = row % 2 === 0
    ? Array.from({ length: 10 }, (_, col) => row * 10 + col + 1)
    : Array.from({ length: 10 }, (_, col) => row * 10 + 10 - col);
  cols.forEach((number) => {
    const square = document.createElement('div');
    square.className = 'square';
    square.dataset.pos = number;
    let label = String(number);
    if (snakes[number]) { square.classList.add('snake'); label += ` S→${snakes[number]}`; }
    if (ladders[number]) { square.classList.add('ladder'); label += ` L→${ladders[number]}`; }
    square.textContent = label;
    board.appendChild(square);
  });
}

function renderTokens() {
  document.querySelectorAll('.token').forEach(token => token.remove());
  players.forEach((player, index) => {
    const square = document.querySelector(`[data-pos="${player.pos}"]`);
    if (square) {
      const token = document.createElement('span');
      token.className = `token p${index + 1}`;
      square.appendChild(token);
    }
  });
}

rollButton.addEventListener('click', () => {
  if (winner) return;
  const value = Math.floor(Math.random() * 6) + 1;
  dice.textContent = value;
  const player = players[turn];
  const oldPos = player.pos;
  if (player.pos + value <= 100) player.pos += value;
  let result = `${player.name} moved ${oldPos} → ${player.pos}. `;
  if (snakes[player.pos]) {
    player.pos = snakes[player.pos];
    result += `Snake! Slid down to ${player.pos}. `;
  } else if (ladders[player.pos]) {
    player.pos = ladders[player.pos];
    result += `Ladder! Climbed to ${player.pos}. `;
  }
  if (player.pos === 100) {
    winner = player.name;
    result += `${winner} wins!`;
  } else {
    turn = 1 - turn;
    result += `${players[turn].name}'s turn`;
  }
  message.textContent = result;
  renderTokens();
});
renderTokens();