let secret = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function check(): void {
    const guess = parseInt((document.getElementById('guess') as HTMLInputElement).value);
    if (!guess || guess < 1 || guess > 100) return;
    attempts++;
    const msg = document.getElementById('message')!;
    if (guess === secret) {
        msg.textContent = `🎉 Correct! You got it in ${attempts} tries!`;
        msg.style.color = '#27ae60';
    } else if (guess < secret) {
        msg.textContent = '📈 Too low! Try higher.';
        msg.style.color = '#3498db';
    } else {
        msg.textContent = '📉 Too high! Try lower.';
        msg.style.color = '#e74c3c';
    }
    document.getElementById('attempts')!.textContent = `Attempts: ${attempts}`;
}

function reset(): void {
    secret = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    (document.getElementById('guess') as HTMLInputElement).value = '';
    document.getElementById('message')!.textContent = '';
    document.getElementById('attempts')!.textContent = '';
}
