interface State { icon: string; label: string; transitions: Record<string, string>; }
const states: Record<string, State> = {
    OFF: { icon: '🔴', label: 'OFF', transitions: { 'Turn On': 'IDLE' } },
    IDLE: { icon: '🟡', label: 'IDLE', transitions: { 'Start': 'RUNNING', 'Turn Off': 'OFF' } },
    RUNNING: { icon: '🟢', label: 'RUNNING', transitions: { 'Pause': 'PAUSED', 'Stop': 'IDLE' } },
    PAUSED: { icon: '🟠', label: 'PAUSED', transitions: { 'Resume': 'RUNNING', 'Stop': 'IDLE' } }
};
let current = 'OFF';
const history: string[] = [];

function render(): void {
    const state = states[current];
    document.getElementById('icon')!.textContent = state.icon;
    document.getElementById('label')!.textContent = state.label;
    document.getElementById('actions')!.innerHTML = Object.keys(state.transitions).map(action =>
        `<button onclick="transition('${action}')">${action}</button>`
    ).join('');
    document.getElementById('history')!.innerHTML = history.slice(-5).reverse().map(h => `<div>${h}</div>`).join('');
}

function transition(action: string): void {
    const next = states[current].transitions[action];
    if (next) { history.push(`${current} → ${action} → ${next}`); current = next; render(); }
}
render();
