interface Note { id: number; title: string; content: string; date: string; }
let notes: Note[] = JSON.parse(localStorage.getItem('notes') || '[]');

function save(): void { localStorage.setItem('notes', JSON.stringify(notes)); }

function render(): void {
    document.getElementById('notes')!.innerHTML = notes.map(n => `
    <div class="note">
      <button class="del" onclick="del(${n.id})">×</button>
      <h3>${n.title}</h3>
      <p>${n.content}</p>
      <small>${n.date}</small>
    </div>
  `).join('');
}

function addNote(): void {
    const title = (document.getElementById('title') as HTMLInputElement).value;
    const content = (document.getElementById('content') as HTMLTextAreaElement).value;
    if (!title) return;
    notes.unshift({ id: Date.now(), title, content, date: new Date().toLocaleDateString() });
    (document.getElementById('title') as HTMLInputElement).value = '';
    (document.getElementById('content') as HTMLTextAreaElement).value = '';
    save(); render();
}

function del(id: number): void {
    notes = notes.filter(n => n.id !== id);
    save(); render();
}

render();
