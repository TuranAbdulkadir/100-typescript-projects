interface Bookmark { id: number; name: string; url: string; }
let bookmarks: Bookmark[] = JSON.parse(localStorage.getItem('bookmarks') || '[]');
function save(): void { localStorage.setItem('bookmarks', JSON.stringify(bookmarks)); }
function render(): void {
    document.getElementById('list')!.innerHTML = bookmarks.map(b => `<div class="bookmark"><a href="${b.url}" target="_blank">${b.name}</a><button class="del" onclick="del(${b.id})">×</button></div>`).join('');
}
function add(): void {
    const name = (document.getElementById('name') as HTMLInputElement).value;
    let url = (document.getElementById('url') as HTMLInputElement).value;
    if (!url.startsWith('http')) url = 'https://' + url;
    if (name && url) { bookmarks.push({ id: Date.now(), name, url }); (document.getElementById('name') as HTMLInputElement).value = ''; (document.getElementById('url') as HTMLInputElement).value = ''; save(); render(); }
}
function del(id: number): void { bookmarks = bookmarks.filter(b => b.id !== id); save(); render(); }
render();
