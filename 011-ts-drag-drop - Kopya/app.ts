let draggedItem: HTMLElement | null = null;

document.querySelectorAll('.item').forEach(item => {
    item.addEventListener('dragstart', () => { draggedItem = item as HTMLElement; item.classList.add('dragging'); });
    item.addEventListener('dragend', () => { item.classList.remove('dragging'); draggedItem = null; });
});

document.querySelectorAll('.column').forEach(col => {
    col.addEventListener('dragover', (e) => { e.preventDefault(); col.classList.add('over'); });
    col.addEventListener('dragleave', () => col.classList.remove('over'));
    col.addEventListener('drop', () => { col.classList.remove('over'); if (draggedItem) col.appendChild(draggedItem); });
});
