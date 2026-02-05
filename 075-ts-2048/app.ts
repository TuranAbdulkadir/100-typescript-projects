let grid: number[][] = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
let score = 0;
const colors: Record<number, string> = { 0: '#cdc1b4', 2: '#eee4da', 4: '#ede0c8', 8: '#f2b179', 16: '#f59563', 32: '#f67c5f', 64: '#f65e3b', 128: '#edcf72', 256: '#edcc61', 512: '#edc850', 1024: '#edc53f', 2048: '#edc22e' };

function addRandom(): void { const empty: [number, number][] = []; grid.forEach((r, i) => r.forEach((c, j) => { if (c === 0) empty.push([i, j]); })); if (empty.length) { const [i, j] = empty[Math.floor(Math.random() * empty.length)]; grid[i][j] = Math.random() < 0.9 ? 2 : 4; } }

function render(): void { document.getElementById('grid')!.innerHTML = grid.flat().map(v => `<div class="cell" style="background:${colors[v] || '#3c3a32'};color:${v > 4 ? '#f9f6f2' : '#776e65'}">${v || ''}</div>`).join(''); document.getElementById('score')!.textContent = score.toString(); }

function slide(row: number[]): number[] { let arr = row.filter(v => v); for (let i = 0; i < arr.length - 1; i++) { if (arr[i] === arr[i + 1]) { arr[i] *= 2; score += arr[i]; arr[i + 1] = 0; } } arr = arr.filter(v => v); while (arr.length < 4) arr.push(0); return arr; }

function move(dir: string): void {
    let moved = false; const rotated = (m: number[][]) => m[0].map((_, i) => m.map(r => r[i]).reverse());
    if (dir === 'left') grid = grid.map(r => { const n = slide(r); if (n.join() !== r.join()) moved = true; return n; });
    if (dir === 'right') grid = grid.map(r => { const n = slide([...r].reverse()).reverse(); if (n.join() !== r.join()) moved = true; return n; });
    if (dir === 'up') { grid = rotated(rotated(rotated(grid))); grid = grid.map(r => slide(r)); grid = rotated(grid); moved = true; }
    if (dir === 'down') { grid = rotated(grid); grid = grid.map(r => slide(r)); grid = rotated(rotated(rotated(grid))); moved = true; }
    if (moved) addRandom(); render();
}

function init(): void { grid = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]; score = 0; addRandom(); addRandom(); render(); }
document.onkeydown = (e) => { if (e.key === 'ArrowLeft') move('left'); if (e.key === 'ArrowRight') move('right'); if (e.key === 'ArrowUp') move('up'); if (e.key === 'ArrowDown') move('down'); };
init();
