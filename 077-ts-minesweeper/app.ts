const SIZE = 10, MINES = 10;
let grid: { mine: boolean; revealed: boolean; count: number }[][] = [];

function init(): void {
    grid = Array(SIZE).fill(0).map(() => Array(SIZE).fill(0).map(() => ({ mine: false, revealed: false, count: 0 })));
    let placed = 0;
    while (placed < MINES) { const r = Math.floor(Math.random() * SIZE), c = Math.floor(Math.random() * SIZE); if (!grid[r][c].mine) { grid[r][c].mine = true; placed++; } }
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (!grid[r][c].mine) grid[r][c].count = getNeighbors(r, c).filter(([nr, nc]) => grid[nr][nc].mine).length;
    render();
}

function getNeighbors(r: number, c: number): [number, number][] {
    const n: [number, number][] = [];
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if ((dr || dc) && r + dr >= 0 && r + dr < SIZE && c + dc >= 0 && c + dc < SIZE) n.push([r + dr, c + dc]);
    return n;
}

function reveal(r: number, c: number): void {
    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE || grid[r][c].revealed) return;
    grid[r][c].revealed = true;
    if (grid[r][c].mine) { alert('💥 Game Over!'); init(); return; }
    if (grid[r][c].count === 0) getNeighbors(r, c).forEach(([nr, nc]) => reveal(nr, nc));
    render();
}

function render(): void {
    document.getElementById('grid')!.innerHTML = grid.flat().map((cell, i) => {
        const r = Math.floor(i / SIZE), c = i % SIZE;
        const cls = cell.revealed ? (cell.mine ? 'cell mine' : 'cell revealed') : 'cell';
        const txt = cell.revealed ? (cell.mine ? '💣' : cell.count || '') : '';
        return `<button class="${cls}" onclick="reveal(${r},${c})">${txt}</button>`;
    }).join('');
}
init();
