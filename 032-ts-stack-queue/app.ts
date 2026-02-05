const stack: string[] = [], queue: string[] = [];
function renderStack(): void { document.getElementById('stack')!.innerHTML = stack.map(v => `<div class="item">${v}</div>`).join(''); }
function renderQueue(): void { document.getElementById('queue')!.innerHTML = queue.map(v => `<div class="item">${v}</div>`).join(''); }
function pushStack(): void { const v = (document.getElementById('stackVal') as HTMLInputElement).value; if (v) { stack.unshift(v); (document.getElementById('stackVal') as HTMLInputElement).value = ''; renderStack(); } }
function popStack(): void { stack.shift(); renderStack(); }
function enqueue(): void { const v = (document.getElementById('queueVal') as HTMLInputElement).value; if (v) { queue.push(v); (document.getElementById('queueVal') as HTMLInputElement).value = ''; renderQueue(); } }
function dequeue(): void { queue.shift(); renderQueue(); }
