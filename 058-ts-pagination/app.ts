const allItems = Array(50).fill(0).map((_, i) => `Item ${i + 1}`);
const perPage = 5;
let currentPage = 1;

function render(): void {
    const start = (currentPage - 1) * perPage;
    const items = allItems.slice(start, start + perPage);
    document.getElementById('items')!.innerHTML = items.map(i => `<div class="item">${i}</div>`).join('');

    const totalPages = Math.ceil(allItems.length / perPage);
    document.getElementById('pagination')!.innerHTML = `
    <button class="page" onclick="go(1)" ${currentPage === 1 ? 'disabled' : ''}>«</button>
    <button class="page" onclick="go(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>‹</button>
    ${[...Array(Math.min(5, totalPages))].map((_, i) => {
        const p = Math.max(1, currentPage - 2) + i;
        return p <= totalPages ? `<button class="page ${p === currentPage ? 'active' : ''}" onclick="go(${p})">${p}</button>` : '';
    }).join('')}
    <button class="page" onclick="go(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>›</button>
    <button class="page" onclick="go(${totalPages})" ${currentPage === totalPages ? 'disabled' : ''}>»</button>
  `;
}

function go(p: number): void { currentPage = p; render(); }
render();
