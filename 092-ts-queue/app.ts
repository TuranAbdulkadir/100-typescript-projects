interface Task { id: number; status: 'pending' | 'running' | 'done'; duration: number; }
const tasks: Task[] = [];
let taskId = 0, concurrency = 2, running = 0;

function addTask(): void {
    tasks.push({ id: ++taskId, status: 'pending', duration: 1000 + Math.random() * 2000 });
    render(); processQueue();
}

async function processQueue(): Promise<void> {
    if (running >= concurrency) return;
    const task = tasks.find(t => t.status === 'pending');
    if (!task) return;

    task.status = 'running'; running++; render();
    await new Promise(r => setTimeout(r, task.duration));
    task.status = 'done'; running--; render();
    processQueue();
}

function render(): void {
    document.getElementById('pending')!.textContent = tasks.filter(t => t.status === 'pending').length.toString();
    document.getElementById('running')!.textContent = tasks.filter(t => t.status === 'running').length.toString();
    document.getElementById('completed')!.textContent = tasks.filter(t => t.status === 'done').length.toString();
    document.getElementById('queue')!.innerHTML = tasks.slice(-10).reverse().map(t =>
        `<div class="task ${t.status}"><span>Task #${t.id}</span><span>${t.status}</span></div>`
    ).join('');
}
render();
