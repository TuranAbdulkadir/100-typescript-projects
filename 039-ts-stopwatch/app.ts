let ms = 0, interval: number | null = null;
const laps: number[] = [];

function render(): void {
    const m = Math.floor(ms / 60000), s = Math.floor((ms % 60000) / 1000), mil = Math.floor((ms % 1000) / 10);
    document.getElementById('time')!.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    document.getElementById('ms')!.textContent = `.${mil.toString().padStart(2, '0')}`;
}

function start(): void { if (!interval) interval = setInterval(() => { ms += 10; render(); }, 10) as unknown as number; }
function pause(): void { if (interval) { clearInterval(interval); interval = null; } }
function reset(): void { pause(); ms = 0; laps.length = 0; render(); document.getElementById('laps')!.innerHTML = ''; }
function lap(): void { if (ms > 0) { laps.push(ms); document.getElementById('laps')!.innerHTML = laps.map((l, i) => `<div>Lap ${i + 1}: ${Math.floor(l / 60000).toString().padStart(2, '0')}:${Math.floor((l % 60000) / 1000).toString().padStart(2, '0')}.${Math.floor((l % 1000) / 10).toString().padStart(2, '0')}</div>`).join(''); } }
render();
