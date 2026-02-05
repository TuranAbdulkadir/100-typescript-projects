const canvas = document.getElementById('canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
let drawing = false;
ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 800, 500);

canvas.onmousedown = () => drawing = true;
canvas.onmouseup = () => drawing = false;
canvas.onmousemove = (e) => {
    if (!drawing) return;
    ctx.beginPath();
    ctx.arc(e.offsetX, e.offsetY, parseInt((document.getElementById('size') as HTMLInputElement).value), 0, Math.PI * 2);
    ctx.fillStyle = (document.getElementById('color') as HTMLInputElement).value;
    ctx.fill();
};

function clear_(): void { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 800, 500); }
function save(): void { const a = document.createElement('a'); a.href = canvas.toDataURL(); a.download = 'drawing.png'; a.click(); }
