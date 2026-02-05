const text = "The quick brown fox jumps over the lazy dog. TypeScript is a typed superset of JavaScript that compiles to plain JavaScript.";
let start: number | null = null, time = 60;

function render(): void {
    const input = (document.getElementById('input') as HTMLInputElement).value;
    document.getElementById('text')!.innerHTML = text.split('').map((c, i) => {
        if (i < input.length) return `<span class="${input[i] === c ? 'correct' : 'wrong'}">${c}</span>`;
        if (i === input.length) return `<span class="current">${c}</span>`;
        return c;
    }).join('');
}

function check(): void {
    if (!start) { start = Date.now(); setInterval(update, 1000); }
    render();
}

function update(): void {
    const elapsed = Math.floor((Date.now() - start!) / 1000);
    const remaining = Math.max(0, 60 - elapsed);
    document.getElementById('time')!.textContent = remaining + 's';
    const input = (document.getElementById('input') as HTMLInputElement).value;
    const words = input.split(' ').length;
    const wpm = Math.round(words / (elapsed / 60) || 0);
    const correct = input.split('').filter((c, i) => c === text[i]).length;
    const acc = Math.round((correct / input.length) * 100) || 100;
    document.getElementById('wpm')!.textContent = wpm.toString();
    document.getElementById('acc')!.textContent = acc + '%';
    if (remaining === 0) (document.getElementById('input') as HTMLInputElement).disabled = true;
}
render();
