let seconds = 25 * 60, interval: number | null = null;

function render(): void {
    const m = Math.floor(seconds / 60), s = seconds % 60;
    document.getElementById('display')!.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function start(): void {
    if (interval) return;
    interval = setInterval(() => {
        seconds--;
        render();
        if (seconds <= 0) { pause(); new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU').play().catch(() => { }); }
    }, 1000) as unknown as number;
}

function pause(): void { if (interval) { clearInterval(interval); interval = null; } }
function reset(): void { pause(); seconds = 25 * 60; render(); }
function setMode(min: number, name: string): void {
    pause(); seconds = min * 60;
    document.getElementById('mode')!.textContent = name;
    document.querySelectorAll('.modes button').forEach(b => b.classList.remove('active'));
    (event?.target as HTMLElement)?.classList.add('active');
    render();
}
render();
