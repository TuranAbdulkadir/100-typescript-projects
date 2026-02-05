const words = ['TYPESCRIPT', 'JAVASCRIPT', 'PROGRAMMING', 'DEVELOPER', 'INTERFACE'];
const word = words[Math.floor(Math.random() * words.length)];
let guessed: string[] = [], lives = 6;

function render(): void {
    document.getElementById('word')!.textContent = word.split('').map(c => guessed.includes(c) ? c : '_').join('');
    document.getElementById('lives')!.textContent = lives.toString();
}

function init(): void {
    document.getElementById('keyboard')!.innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(c =>
        `<button class="key" onclick="guess('${c}')">${c}</button>`
    ).join('');
    render();
}

function guess(c: string): void {
    if (guessed.includes(c)) return;
    guessed.push(c);
    const btn = [...document.querySelectorAll('.key')].find(b => b.textContent === c) as HTMLButtonElement;
    btn.disabled = true;
    if (word.includes(c)) { btn.classList.add('correct'); }
    else { btn.classList.add('wrong'); lives--; }
    render();
    if (word.split('').every(c => guessed.includes(c))) document.getElementById('status')!.textContent = '🎉 You Won!';
    else if (lives === 0) document.getElementById('status')!.textContent = `💀 Game Over! Word: ${word}`;
}
init();
