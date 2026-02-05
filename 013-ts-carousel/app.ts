let current: number = 0;
const slides = document.querySelectorAll('.slide');
const total = slides.length;

function render(): void {
    (document.getElementById('slides') as HTMLElement).style.transform = `translateX(-${current * 100}%)`;
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
}

function next(): void { current = (current + 1) % total; render(); }
function prev(): void { current = (current - 1 + total) % total; render(); }
function goTo(i: number): void { current = i; render(); }

document.getElementById('dots')!.innerHTML = Array(total).fill(0).map((_, i) => `<div class="dot${i === 0 ? ' active' : ''}" onclick="goTo(${i})"></div>`).join('');
setInterval(next, 4000);
