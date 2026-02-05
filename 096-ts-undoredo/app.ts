let items: string[] = [];
const undoStack: string[][] = [];
const redoStack: string[][] = [];

function saveState(): void { undoStack.push([...items]); redoStack.length = 0; }

function render(): void {
    document.getElementById('items')!.innerHTML = items.map(i => `<div class="item">${i}</div>`).join('') || '<div class="item">No items</div>';
    document.getElementById('undoStack')!.innerHTML = undoStack.map((_, i) => `<div>State ${i + 1}</div>`).join('') || '-';
    document.getElementById('redoStack')!.innerHTML = redoStack.map((_, i) => `<div>State ${i + 1}</div>`).join('') || '-';
    (document.getElementById('undoBtn') as HTMLButtonElement).disabled = undoStack.length === 0;
    (document.getElementById('redoBtn') as HTMLButtonElement).disabled = redoStack.length === 0;
}

function add(): void {
    const input = document.getElementById('input') as HTMLInputElement;
    if (input.value) { saveState(); items.push(input.value); input.value = ''; render(); }
}

function undo(): void {
    if (undoStack.length) { redoStack.push([...items]); items = undoStack.pop()!; render(); }
}

function redo(): void {
    if (redoStack.length) { undoStack.push([...items]); items = redoStack.pop()!; render(); }
}
render();
