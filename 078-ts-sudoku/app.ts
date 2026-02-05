const puzzle = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0], [6, 0, 0, 1, 9, 5, 0, 0, 0], [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3], [4, 0, 0, 8, 0, 3, 0, 0, 1], [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0], [0, 0, 0, 4, 1, 9, 0, 0, 5], [0, 0, 0, 0, 8, 0, 0, 7, 9]
];
let grid: number[][] = puzzle.map(r => [...r]);

function init(): void { grid = puzzle.map(r => [...r]); render(); }

function render(): void {
    document.getElementById('grid')!.innerHTML = grid.flat().map((v, i) => {
        const fixed = puzzle[Math.floor(i / 9)][i % 9] !== 0;
        return `<input class="cell ${fixed ? 'fixed' : ''}" type="text" maxlength="1" value="${v || ''}" ${fixed ? 'readonly' : ''} onchange="update(${i}, this.value)">`;
    }).join('');
}

function update(i: number, val: string): void { grid[Math.floor(i / 9)][i % 9] = parseInt(val) || 0; }

function check(): void {
    const valid = grid.every((row, r) => row.every((_, c) => {
        const v = grid[r][c];
        if (v < 1 || v > 9) return false;
        for (let i = 0; i < 9; i++) { if (i !== c && grid[r][i] === v) return false; if (i !== r && grid[i][c] === v) return false; }
        const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if ((br + i !== r || bc + j !== c) && grid[br + i][bc + j] === v) return false;
        return true;
    }));
    alert(valid ? '✅ Correct!' : '❌ Not quite right');
}
init();
