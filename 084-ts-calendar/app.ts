let currentDate = new Date();
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function render(): void {
    const year = currentDate.getFullYear(), month = currentDate.getMonth();
    document.getElementById('monthYear')!.textContent = `${months[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrev = new Date(year, month, 0).getDate();
    const today = new Date();

    let html = '';
    for (let i = firstDay - 1; i >= 0; i--) html += `<div class="date other">${daysInPrev - i}</div>`;
    for (let i = 1; i <= daysInMonth; i++) {
        const isToday = i === today.getDate() && month === today.getMonth() && year === today.getFullYear();
        html += `<div class="date ${isToday ? 'today' : ''}">${i}</div>`;
    }
    const remaining = 42 - (firstDay + daysInMonth);
    for (let i = 1; i <= remaining; i++) html += `<div class="date other">${i}</div>`;
    document.getElementById('dates')!.innerHTML = html;
}

function prev(): void { currentDate.setMonth(currentDate.getMonth() - 1); render(); }
function next(): void { currentDate.setMonth(currentDate.getMonth() + 1); render(); }
render();
