const canvas = document.getElementById('game') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const W = 600, H = 400;
let paddle1 = 150, paddle2 = 150, py = 80;
let ball = { x: 300, y: 200, vx: 4, vy: 3 };
let score1 = 0, score2 = 0;

document.onmousemove = (e) => { paddle1 = e.clientY - canvas.getBoundingClientRect().top - py / 2; };

function loop(): void {
    ball.x += ball.vx; ball.y += ball.vy;
    if (ball.y < 0 || ball.y > H) ball.vy *= -1;
    paddle2 = ball.y - py / 2;
    if (ball.x < 30 && ball.y > paddle1 && ball.y < paddle1 + py) ball.vx *= -1;
    if (ball.x > W - 30 && ball.y > paddle2 && ball.y < paddle2 + py) ball.vx *= -1;
    if (ball.x < 0) { score2++; ball = { x: 300, y: 200, vx: 4, vy: 3 }; }
    if (ball.x > W) { score1++; ball = { x: 300, y: 200, vx: -4, vy: 3 }; }

    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fff';
    ctx.fillRect(10, paddle1, 10, py); ctx.fillRect(W - 20, paddle2, 10, py);
    ctx.beginPath(); ctx.arc(ball.x, ball.y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.font = '30px Arial'; ctx.fillText(score1.toString(), 250, 50); ctx.fillText(score2.toString(), 330, 50);
    requestAnimationFrame(loop);
}
loop();
