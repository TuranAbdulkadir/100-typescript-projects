const totalItems = 10000, itemHeight = 50, visibleCount = 12, bufferCount = 5;
const list = document.getElementById('list')!;
const content = document.getElementById('content')!;
content.style.height = `${totalItems * itemHeight}px`;

function render(): void {
    const scrollTop = list.scrollTop;
    const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - bufferCount);
    const endIndex = Math.min(totalItems, startIndex + visibleCount + bufferCount * 2);

    content.innerHTML = '';
    for (let i = startIndex; i < endIndex; i++) {
        const item = document.createElement('div');
        item.className = 'item';
        item.style.top = `${i * itemHeight}px`;
        item.textContent = `Item #${i + 1} - Virtual scrolling example`;
        content.appendChild(item);
    }
}

list.addEventListener('scroll', render);
render();
