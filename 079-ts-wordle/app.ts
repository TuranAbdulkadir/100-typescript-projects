const words = ['REACT', 'TYPES', 'CODER', 'LOGIC', 'ARRAY', 'CLASS'];
const target = words[Math.floor(Math.random() * words.length)];
let guesses: string[] = [], current = '';

function render(): void {
    const board = document.getElementById('board')!;
    board.innerHTML = '';
    for (let i = 0; i < 6; i++) {
        const row = document.createElement('div'); row.className = 'row';
        for (let j = 0; j < 5; j++) {
            const cell = document.createElement('div'); cell.className = 'cell';
            const guess = guesses[i];
            if (guess) {
                cell.textContent = guess[j];
                if (target[j] === guess[j]) cell.classList.add('correct');
                else if (target.includes(guess[j])) cell.classList.add('present');
                else cell.classList.add('absent');
            } else if (i === guesses.length) cell.textContent = current[j] || '';
            row.appendChild(cell);
        }
        board.appendChild(row);
    }
}

function initKeyboard(): void {
    const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
    document.getElementById('keyboard')!.innerHTML = rows.map(r => `<div class="kb-row">${r.split('').map(k => `<button class="key" onclick="press('${k}')">${k}</button>`).join('')}</div>`).join('') + '<div class="kb-row"><button class="key" onclick="press(\'ENTER\')">ENTER</button><button class="key" onclick="press(\'DEL\')">DEL</button></div>';
}

function press(key: string): void {
    if (guesses.length >= 6) return;
    if (key === 'ENTER' && current.length === 5) { guesses.push(current); current = ''; if (guesses[guesses.length - 1] === target) setTimeout(() => alert('🎉 You won!'), 100); else if (guesses.length === 6) setTimeout(() => alert(`Word was: ${target}`), 100); }
    else if (key === 'DEL') current = current.slice(0, -1);
    else if (current.length < 5 && key.length === 1) current += key;
    render();
}

document.onkeydown = (e) => { if (e.key === 'Enter') press('ENTER'); else if (e.key === 'Backspace') press('DEL'); else if (/^[a-zA-Z]$/.test(e.key)) press(e.key.toUpperCase()); };
initKeyboard(); render();
