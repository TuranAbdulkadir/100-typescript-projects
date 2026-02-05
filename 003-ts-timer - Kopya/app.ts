let seconds: number = 0;
let interval: number | null = null;
const display = document.getElementById('display')!;

function format(s: number): string {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return [h, m, sec].map(n => n.toString().padStart(2, '0')).join(':');
}

function start(): void {
    if (interval) return;
    interval = setInterval(() => {
        seconds++;
        display.textContent = format(seconds);
    }, 1000) as unknown as number;
}

function pause(): void {
    if (interval) { clearInterval(interval); interval = null; }
}

function reset(): void {
    pause();
    seconds = 0;
    display.textContent = format(seconds);
}
