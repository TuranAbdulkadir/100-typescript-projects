let history: string[] = [];

function toHex(n: number): string { return n.toString(16).padStart(2, '0'); }

function update(): void {
    const r = parseInt((document.getElementById('r') as HTMLInputElement).value);
    const g = parseInt((document.getElementById('g') as HTMLInputElement).value);
    const b = parseInt((document.getElementById('b') as HTMLInputElement).value);

    document.getElementById('rv')!.textContent = r.toString();
    document.getElementById('gv')!.textContent = g.toString();
    document.getElementById('bv')!.textContent = b.toString();

    const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
    const rgb = `rgb(${r},${g},${b})`;

    document.getElementById('preview')!.style.background = hex;
    document.getElementById('hex')!.textContent = hex;
    document.getElementById('rgb')!.textContent = rgb;
}

function copyColor(el: HTMLElement): void {
    const color = el.textContent!;
    navigator.clipboard.writeText(color);
    if (!history.includes(color)) {
        history.unshift(color);
        if (history.length > 5) history.pop();
        renderHistory();
    }
}

function renderHistory(): void {
    document.getElementById('history')!.innerHTML = history.map(c =>
        `<div class="history-item" style="background:${c}" onclick="applyColor('${c}')"></div>`
    ).join('');
}

function applyColor(color: string): void {
    if (color.startsWith('#')) {
        const r = parseInt(color.slice(1, 3), 16);
        const g = parseInt(color.slice(3, 5), 16);
        const b = parseInt(color.slice(5, 7), 16);
        (document.getElementById('r') as HTMLInputElement).value = r.toString();
        (document.getElementById('g') as HTMLInputElement).value = g.toString();
        (document.getElementById('b') as HTMLInputElement).value = b.toString();
        update();
    }
}
