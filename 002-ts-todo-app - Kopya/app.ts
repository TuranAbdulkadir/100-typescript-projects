interface Todo { id: number; text: string; done: boolean; }
let todos: Todo[] = JSON.parse(localStorage.getItem('todos') || '[]');
let currentFilter: string = 'all';

function save(): void { localStorage.setItem('todos', JSON.stringify(todos)); }

function render(): void {
    const list = document.getElementById('list')!;
    const filtered = todos.filter(t => currentFilter === 'all' || (currentFilter === 'done' ? t.done : !t.done));
    list.innerHTML = filtered.map(t => `
    <div class="todo ${t.done ? 'done' : ''}" onclick="toggle(${t.id})">
      <span>${t.text}</span>
      <button onclick="event.stopPropagation();remove(${t.id})">×</button>
    </div>
  `).join('');
    document.getElementById('count')!.textContent = `${todos.filter(t => !t.done).length} tasks left`;
}

function addTodo(): void {
    const input = document.getElementById('input') as HTMLInputElement;
    if (!input.value.trim()) return;
    todos.push({ id: Date.now(), text: input.value, done: false });
    input.value = '';
    save(); render();
}

function toggle(id: number): void {
    const todo = todos.find(t => t.id === id);
    if (todo) todo.done = !todo.done;
    save(); render();
}

function remove(id: number): void {
    todos = todos.filter(t => t.id !== id);
    save(); render();
}

function filter(type: string): void {
    currentFilter = type;
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
    event?.target && (event.target as HTMLElement).classList.add('active');
    render();
}

document.getElementById('input')!.addEventListener('keypress', (e) => e.key === 'Enter' && addTodo());
render();
