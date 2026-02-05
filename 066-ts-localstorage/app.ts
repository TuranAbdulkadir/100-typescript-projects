function render(): void {
    const items: [string, string][] = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)!;
        items.push([key, localStorage.getItem(key)!]);
    }
    document.getElementById('items')!.innerHTML = items.length
        ? items.map(([k, v]) => `<div class="item"><span><strong>${k}:</strong> ${v}</span><button onclick="del('${k}')">Delete</button></div>`).join('')
        : '<div class="item">No items stored</div>';
}

function set(): void {
    const key = (document.getElementById('key') as HTMLInputElement).value;
    const value = (document.getElementById('value') as HTMLInputElement).value;
    if (key && value) { localStorage.setItem(key, value); render(); }
}

function del(key: string): void { localStorage.removeItem(key); render(); }
render();
