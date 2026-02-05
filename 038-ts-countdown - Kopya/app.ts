let targetDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

function update(): void {
    const diff = Math.max(0, targetDate.getTime() - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);
    document.getElementById('days')!.textContent = days.toString().padStart(2, '0');
    document.getElementById('hours')!.textContent = hours.toString().padStart(2, '0');
    document.getElementById('mins')!.textContent = mins.toString().padStart(2, '0');
    document.getElementById('secs')!.textContent = secs.toString().padStart(2, '0');
}

function setTarget(): void {
    const val = (document.getElementById('target') as HTMLInputElement).value;
    if (val) targetDate = new Date(val);
}

setInterval(update, 1000);
update();
