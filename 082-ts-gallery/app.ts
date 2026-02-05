interface Photo { id: number; title: string; url: string; }
const photos: Photo[] = Array(12).fill(0).map((_, i) => ({
    id: i, title: `Photo ${i + 1}`, url: `https://picsum.photos/400/300?random=${i}`
}));

function render(): void {
    document.getElementById('gallery')!.innerHTML = photos.map(p => `
    <div class="card" onclick="open('${p.url}')">
      <img src="${p.url}" alt="${p.title}">
      <div class="info">${p.title}</div>
    </div>
  `).join('');
}

function open(url: string): void {
    (document.getElementById('modalImg') as HTMLImageElement).src = url;
    document.getElementById('modal')!.classList.add('show');
}

function close(): void {
    document.getElementById('modal')!.classList.remove('show');
}

document.onkeydown = (e) => { if (e.key === 'Escape') close(); };
render();
