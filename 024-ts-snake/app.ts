const canvas = document.getElementById('game') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const grid = 20, cols = 20, rows = 20;
let snake = [{ x: 10, y: 10 }];
let food = { x: 15, y: 15 };
let dir = { x: 1, y: 0 };
let score = 0;

document.onkeydown = (e) => {
    if (e.key === 'ArrowUp' && dir.y !== 1) dir = { x: 0, y: -1 };
    if (e.key === 'ArrowDown' && dir.y !== -1) dir = { x: 0, y: 1 };
    if (e.key === 'ArrowLeft' && dir.x !== 1) dir = { x: -1, y: 0 };
    if (e.key === 'ArrowRight' && dir.x !== -1) dir = { x: 1, y: 0 };
};

function loop(): void {
    const head = { x: (snake[0].x + dir.x + cols) % cols, y: (snake[0].y + dir.y + rows) % rows };
    if (snake.some(s => s.x === head.x && s.y === head.y)) { snake = [{ x: 10, y: 10 }]; score = 0; dir = { x: 1, y: 0 }; }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) { score++; document.getElementById('score')!.textContent = score.toString(); food = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) }; }
    else snake.pop();

    ctx.fillStyle = '#0f3460'; ctx.fillRect(0, 0, 400, 400);
    ctx.fillStyle = '#e74c3c'; ctx.fillRect(food.x * grid, food.y * grid, grid - 2, grid - 2);
    snake.forEach((s, i) => { ctx.fillStyle = i === 0 ? '#27ae60' : '#2ecc71'; ctx.fillRect(s.x * grid, s.y * grid, grid - 2, grid - 2); });
}
setInterval(loop, 100);
