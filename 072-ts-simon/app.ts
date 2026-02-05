const colors = ['green', 'red', 'yellow', 'blue'];
let sequence: string[] = [], playerSeq: string[] = [], playing = false;

function flash(color: string): Promise<void> {
    return new Promise(resolve => {
        const btn = document.querySelector(`[data-color="${color}"]`)!;
        btn.classList.add('active');
        setTimeout(() => { btn.classList.remove('active'); resolve(); }, 500);
    });
}

async function playSequence(): Promise<void> {
    for (const color of sequence) { await flash(color); await new Promise(r => setTimeout(r, 300)); }
}

async function start(): Promise<void> {
    sequence = []; playerSeq = []; playing = true;
    document.getElementById('message')!.textContent = '';
    await nextRound();
}

async function nextRound(): Promise<void> {
    playerSeq = [];
    sequence.push(colors[Math.floor(Math.random() * 4)]);
    document.getElementById('score')!.textContent = (sequence.length - 1).toString();
    await playSequence();
}

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', async () => {
        if (!playing) return;
        const color = (btn as HTMLElement).dataset.color!;
        playerSeq.push(color);
        await flash(color);
        if (playerSeq[playerSeq.length - 1] !== sequence[playerSeq.length - 1]) {
            playing = false;
            document.getElementById('message')!.textContent = '❌ Game Over!';
            return;
        }
        if (playerSeq.length === sequence.length) { setTimeout(nextRound, 1000); }
    });
});
