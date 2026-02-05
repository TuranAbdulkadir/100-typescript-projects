interface Song { title: string; artist: string; }
const songs: Song[] = [
    { title: 'Summer Vibes', artist: 'DJ Cool' },
    { title: 'Midnight Dreams', artist: 'Luna' },
    { title: 'Electric Heart', artist: 'Neon Pulse' }
];
let current = 0, playing = false, progress = 0;

function render(): void {
    document.getElementById('title')!.textContent = songs[current].title;
    document.getElementById('artist')!.textContent = songs[current].artist;
    document.getElementById('playBtn')!.textContent = playing ? '⏸' : '▶';
}

function toggle(): void { playing = !playing; render(); if (playing) simulate(); }
function prev(): void { current = (current - 1 + songs.length) % songs.length; progress = 0; render(); }
function next(): void { current = (current + 1) % songs.length; progress = 0; render(); }
function seek(e: MouseEvent): void { progress = (e.offsetX / (e.target as HTMLElement).offsetWidth) * 100; (document.getElementById('progress') as HTMLElement).style.width = progress + '%'; }

function simulate(): void {
    if (!playing) return;
    progress += 0.5;
    if (progress >= 100) { next(); progress = 0; }
    (document.getElementById('progress') as HTMLElement).style.width = progress + '%';
    setTimeout(simulate, 100);
}
render();
