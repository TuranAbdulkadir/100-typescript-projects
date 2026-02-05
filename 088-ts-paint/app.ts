const canvas = document.getElementById('canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
let drawing = false, tool = 'brush';
ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 800, 500);
ctx.lineCap = 'round'; ctx.lineJoin = 'round';

function setTool(t: string): void {
    tool = t;
    document.querySelectorAll('.tool').forEach(b => b.classList.remove('active'));
    document.getElementById(t)?.classList.add('active');
}

function clearCanvas(): void { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 800, 500); }

canvas.onmousedown = (e) => { drawing = true; ctx.beginPath(); ctx.moveTo(e.offsetX, e.offsetY); };
canvas.onmouseup = () => drawing = false;
canvas.onmouseout = () => drawing = false;
canvas.onmousemove = (e) => {
    if (!drawing) return;
    ctx.lineWidth = parseInt((document.getElementById('size') as HTMLInputElement).value);
    ctx.strokeStyle = tool === 'eraser' ? '#fff' : (document.getElementById('color') as HTMLInputElement).value;
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
};
