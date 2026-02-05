const canvas = document.getElementById('game') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
let ball = { x: 240, y: 280, dx: 3, dy: -3, r: 8 };
let paddle = { x: 190, w: 100, h: 10 };
const bricks: { x: number; y: number; alive: boolean }[] = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) bricks.push({ x: c * 58 + 10, y: r * 25 + 30, alive: true });

document.onmousemove = (e) => { paddle.x = e.clientX - canvas.getBoundingClientRect().left - paddle.w / 2; };

function draw(): void {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 480, 320);
    // Ball
    ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
    // Paddle
    ctx.fillStyle = '#3498db'; ctx.fillRect(paddle.x, 300, paddle.w, paddle.h);
    // Bricks
    bricks.forEach(b => { if (b.alive) { ctx.fillStyle = '#e74c3c'; ctx.fillRect(b.x, b.y, 55, 20); } });
    // Move ball
    ball.x += ball.dx; ball.y += ball.dy;
    if (ball.x < ball.r || ball.x > 480 - ball.r) ball.dx *= -1;
    if (ball.y < ball.r) ball.dy *= -1;
    if (ball.y > 290 && ball.x > paddle.x && ball.x < paddle.x + paddle.w) ball.dy *= -1;
    if (ball.y > 320) { ball = { x: 240, y: 280, dx: 3, dy: -3, r: 8 }; }
    // Brick collision
    bricks.forEach(b => { if (b.alive && ball.x > b.x && ball.x < b.x + 55 && ball.y > b.y && ball.y < b.y + 20) { b.alive = false; ball.dy *= -1; } });
    requestAnimationFrame(draw);
}
draw();
