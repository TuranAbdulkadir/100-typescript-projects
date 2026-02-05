const icons = ['🍎', '🍊', '🍋', '🍇', '🍓', '🍒', '🥝', '🍑'];
let cards = [...icons, ...icons].sort(() => Math.random() - 0.5);
let flipped: number[] = [], matched: number[] = [], moves = 0;

function render(): void {
    document.getElementById('grid')!.innerHTML = cards.map((c, i) =>
        `<div class="card ${flipped.includes(i) ? 'flipped' : ''} ${matched.includes(i) ? 'matched' : ''}" onclick="flip(${i})">${c}</div>`
    ).join('');
    document.getElementById('moves')!.textContent = moves.toString();
    document.getElementById('matched')!.textContent = (matched.length / 2).toString();
}

function flip(i: number): void {
    if (flipped.length >= 2 || flipped.includes(i) || matched.includes(i)) return;
    flipped.push(i);
    render();
    if (flipped.length === 2) {
        moves++;
        if (cards[flipped[0]] === cards[flipped[1]]) { matched.push(...flipped); flipped = []; render(); }
        else setTimeout(() => { flipped = []; render(); }, 800);
    }
}
render();
