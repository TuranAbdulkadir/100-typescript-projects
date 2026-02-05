const canvas = document.getElementById('game') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
let bird = { x: 80, y: 250, vy: 0 }, pipes: { x: number; gap: number }[] = [], score = 0, gameOver = false;

document.onclick = () => { if (gameOver) { bird = { x: 80, y: 250, vy: 0 }; pipes = []; score = 0; gameOver = false; } else bird.vy = -8; };

function loop(): void {
    ctx.fillStyle = '#4ec0ca'; ctx.fillRect(0, 0, 400, 500);
    // Bird
    bird.vy += 0.4; bird.y += bird.vy;
    ctx.fillStyle = '#f1c40f'; ctx.beginPath(); ctx.arc(bird.x, bird.y, 18, 0, Math.PI * 2); ctx.fill();
    // Pipes
    if (!gameOver && (pipes.length === 0 || pipes[pipes.length - 1].x < 250)) pipes.push({ x: 400, gap: Math.random() * 200 + 100 });
    pipes.forEach(p => {
        if (!gameOver) p.x -= 3;
        ctx.fillStyle = '#27ae60';
        ctx.fillRect(p.x, 0, 50, p.gap);
        ctx.fillRect(p.x, p.gap + 120, 50, 500);
        if (bird.x > p.x && bird.x < p.x + 50 && (bird.y < p.gap || bird.y > p.gap + 120)) gameOver = true;
        if (p.x === bird.x) score++;
    });
    pipes = pipes.filter(p => p.x > -50);
    if (bird.y > 500 || bird.y < 0) gameOver = true;
    ctx.fillStyle = '#fff'; ctx.font = '24px Arial'; ctx.fillText(`Score: ${score}`, 10, 30);
    if (gameOver) { ctx.fillStyle = '#e74c3c'; ctx.font = '36px Arial'; ctx.fillText('Game Over!', 110, 250); ctx.font = '18px Arial'; ctx.fillText('Click to restart', 140, 290); }
    requestAnimationFrame(loop);
}
loop();
