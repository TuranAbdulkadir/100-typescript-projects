const canvas = document.getElementById('game') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const size = 20, cols = 10, rows = 20;
const shapes = [[[1, 1, 1, 1]], [[1, 1], [1, 1]], [[0, 1, 0], [1, 1, 1]], [[1, 0, 0], [1, 1, 1]], [[0, 0, 1], [1, 1, 1]], [[1, 1, 0], [0, 1, 1]], [[0, 1, 1], [1, 1, 0]]];
const colors = ['#00f0f0', '#f0f000', '#a000f0', '#f0a000', '#0000f0', '#00f000', '#f00000'];
let board = Array(rows).fill(0).map(() => Array(cols).fill(0));
let piece: { shape: number[][]; x: number; y: number; color: string } = spawn();
let score = 0, level = 1;

function spawn() { const i = Math.floor(Math.random() * shapes.length); return { shape: shapes[i], x: 3, y: 0, color: colors[i] }; }

function valid(px: number, py: number, ps: number[][]): boolean {
    for (let y = 0; y < ps.length; y++) for (let x = 0; x < ps[y].length; x++)
        if (ps[y][x] && (py + y >= rows || px + x < 0 || px + x >= cols || board[py + y]?.[px + x])) return false;
    return true;
}

function merge(): void { piece.shape.forEach((r, y) => r.forEach((v, x) => { if (v) board[piece.y + y][piece.x + x] = piece.color; })); }
function rotate(): number[][] { return piece.shape[0].map((_, i) => piece.shape.map(r => r[i]).reverse()); }

function clear(): void {
    for (let y = rows - 1; y >= 0; y--) {
        if (board[y].every(c => c)) { board.splice(y, 1); board.unshift(Array(cols).fill(0)); score += 100; y++; }
    }
    document.getElementById('score')!.textContent = score.toString();
    level = Math.floor(score / 500) + 1;
    document.getElementById('level')!.textContent = level.toString();
}

function draw(): void {
    ctx.fillStyle = '#0f0f1a'; ctx.fillRect(0, 0, 200, 400);
    board.forEach((r, y) => r.forEach((c, x) => { if (c) { ctx.fillStyle = c as string; ctx.fillRect(x * size, y * size, size - 1, size - 1); } }));
    piece.shape.forEach((r, y) => r.forEach((v, x) => { if (v) { ctx.fillStyle = piece.color; ctx.fillRect((piece.x + x) * size, (piece.y + y) * size, size - 1, size - 1); } }));
}

function drop(): void {
    if (valid(piece.x, piece.y + 1, piece.shape)) piece.y++;
    else { merge(); clear(); piece = spawn(); if (!valid(piece.x, piece.y, piece.shape)) { alert('Game Over!'); board = Array(rows).fill(0).map(() => Array(cols).fill(0)); score = 0; } }
    draw();
}

document.onkeydown = (e) => {
    if (e.key === 'ArrowLeft' && valid(piece.x - 1, piece.y, piece.shape)) piece.x--;
    if (e.key === 'ArrowRight' && valid(piece.x + 1, piece.y, piece.shape)) piece.x++;
    if (e.key === 'ArrowDown') drop();
    if (e.key === 'ArrowUp') { const r = rotate(); if (valid(piece.x, piece.y, r)) piece.shape = r; }
    draw();
};
setInterval(() => drop(), 1000 - level * 100);
draw();
