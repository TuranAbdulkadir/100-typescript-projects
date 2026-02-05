const canvas = document.getElementById('chart') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const data = [65, 59, 80, 81, 56, 55, 72];
const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#e67e22'];
const maxVal = Math.max(...data);
const barWidth = 60, gap = 20, startX = 60, startY = 350;

ctx.fillStyle = '#fff'; ctx.font = '20px Arial';
ctx.fillText('📊 Weekly Sales', 230, 40);

data.forEach((v, i) => {
    const h = (v / maxVal) * 280;
    const x = startX + i * (barWidth + gap);
    ctx.fillStyle = colors[i];
    ctx.fillRect(x, startY - h, barWidth, h);
    ctx.fillStyle = '#888'; ctx.font = '14px Arial';
    ctx.fillText(labels[i], x + 15, startY + 25);
    ctx.fillStyle = '#fff';
    ctx.fillText(v.toString(), x + 20, startY - h - 10);
});
