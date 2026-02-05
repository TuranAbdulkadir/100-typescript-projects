interface Task { id: number; title: string; status: string; }
let tasks: Task[] = JSON.parse(localStorage.getItem('kanban') || '[]');
let draggedId: number | null = null;

function save(): void { localStorage.setItem('kanban', JSON.stringify(tasks)); }

function render(): void {
    ['todo', 'progress', 'done'].forEach(status => {
        document.getElementById(status)!.innerHTML = tasks.filter(t => t.status === status).map(t => `
      <div class="task" draggable="true" ondragstart="dragStart(${t.id})" ondragend="dragEnd()">
        <div class="title">${t.title}</div>
      </div>
    `).join('');
    });
}

function add(status: string): void {
    const title = prompt('Task title:');
    if (title) { tasks.push({ id: Date.now(), title, status }); save(); render(); }
}

function dragStart(id: number): void { draggedId = id; }
function dragEnd(): void { draggedId = null; }

document.querySelectorAll('.column').forEach(col => {
    col.addEventListener('dragover', (e) => e.preventDefault());
    col.addEventListener('drop', () => {
        if (draggedId) {
            const task = tasks.find(t => t.id === draggedId);
            if (task) { task.status = (col as HTMLElement).dataset.status!; save(); render(); }
        }
    });
});
render();
