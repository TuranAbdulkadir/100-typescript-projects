interface Habit { id: number; name: string; streak: number; doneToday: boolean; }
let habits: Habit[] = JSON.parse(localStorage.getItem('habits') || '[]');
function save(): void { localStorage.setItem('habits', JSON.stringify(habits)); }
function render(): void {
    document.getElementById('list')!.innerHTML = habits.map(h => `
    <div class="habit"><div><span class="name">${h.name}</span><div class="streak">🔥 ${h.streak} day streak</div></div><div class="check ${h.doneToday ? 'done' : ''}" onclick="toggle(${h.id})">${h.doneToday ? '✓' : ''}</div></div>
  `).join('');
}
function add(): void {
    const name = (document.getElementById('name') as HTMLInputElement).value;
    if (name) { habits.push({ id: Date.now(), name, streak: 0, doneToday: false }); (document.getElementById('name') as HTMLInputElement).value = ''; save(); render(); }
}
function toggle(id: number): void {
    const h = habits.find(h => h.id === id);
    if (h) { h.doneToday = !h.doneToday; h.streak += h.doneToday ? 1 : -1; save(); render(); }
}
render();
