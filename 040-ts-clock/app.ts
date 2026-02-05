function update(): void {
    const now = new Date();
    const h = now.getHours() % 12, m = now.getMinutes(), s = now.getSeconds();
    (document.getElementById('hour') as HTMLElement).style.transform = `rotate(${h * 30 + m * 0.5}deg)`;
    (document.getElementById('min') as HTMLElement).style.transform = `rotate(${m * 6}deg)`;
    (document.getElementById('sec') as HTMLElement).style.transform = `rotate(${s * 6}deg)`;
    document.getElementById('digital')!.textContent = now.toLocaleTimeString();
}

// Add hour marks
for (let i = 0; i < 12; i++) {
    const mark = document.createElement('div');
    mark.className = 'mark';
    mark.style.transform = `rotate(${i * 30}deg)`;
    document.getElementById('clock')!.appendChild(mark);
}

setInterval(update, 1000);
update();
