const board = document.querySelector('#board');
const files = 'abcdefgh';

for (let row = 0; row < 8; row++) {
  for (let col = 0; col < 8; col++) {
    const square = document.createElement('div');
    const light = (row + col) % 2 === 0;
    square.className = `square ${light ? 'light' : 'dark'}`;
    square.textContent = `${files[col]}${8 - row}`;
    board.appendChild(square);
  }
}