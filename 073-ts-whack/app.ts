let score = 0, time = 30, gameInterval: number | undefined, moleInterval: number | undefined;

function init(): void {
    document.getElementById('grid')!.innerHTML = Array(9).fill(0).map((_, i) => `<div class="hole" data-index="${i}"></div>`).join('');
    document.querySelectorAll('.hole').forEach(h => h.addEventListener('click', whack));
}

function whack(e: Event): void {
    const hole = e.target as HTMLElement;
    if (hole.classList.contains('mole')) {
        score++;
        document.getElementById('score')!.textContent = score.toString();
        hole.classList.remove('mole');
        hole.textContent = '';
    }
}

function showMole(): void {
    document.querySelectorAll('.hole').forEach(h => { h.classList.remove('mole'); h.textContent = ''; });
    const holes = document.querySelectorAll('.hole');
    const i = Math.floor(Math.random() * 9);
    holes[i].classList.add('mole');
    holes[i].textContent = '🐹';
}

function start(): void {
    score = 0; time = 30;
    document.getElementById('score')!.textContent = '0';
    document.getElementById('time')!.textContent = '30';
    clearInterval(gameInterval); clearInterval(moleInterval);
    moleInterval = setInterval(showMole, 800) as unknown as number;
    gameInterval = setInterval(() => {
        time--;
        document.getElementById('time')!.textContent = time.toString();
        if (time <= 0) { clearInterval(gameInterval); clearInterval(moleInterval); document.querySelectorAll('.hole').forEach(h => { h.classList.remove('mole'); h.textContent = ''; }); }
    }, 1000) as unknown as number;
}
init();
