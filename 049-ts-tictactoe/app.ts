let board: string[] = Array(9).fill('');
let turn: 'X' | 'O' = 'X';
const wins = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

function render(): void {
    document.getElementById('board')!.innerHTML = board.map((c, i) => `<button class="cell ${c.toLowerCase()}" onclick="play(${i})">${c}</button>`).join('');
}

function checkWin(): string | null {
    for (const [a, b, c] of wins) if (board[a] && board[a] === board[b] && board[b] === board[c]) return board[a];
    return board.every(c => c) ? 'Draw' : null;
}

function play(i: number): void {
    if (board[i] || checkWin()) return;
    board[i] = turn;
    const winner = checkWin();
    if (winner) document.getElementById('status')!.textContent = winner === 'Draw' ? "It's a Draw!" : `${winner} Wins!`;
    else { turn = turn === 'X' ? 'O' : 'X'; document.getElementById('status')!.textContent = `${turn}'s turn`; }
    render();
}

function reset(): void { board = Array(9).fill(''); turn = 'X'; document.getElementById('status')!.textContent = "X's turn"; render(); }
render();
