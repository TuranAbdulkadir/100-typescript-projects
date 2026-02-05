interface Item { title: string; desc: string; }
const items: Item[] = [
    { title: 'TypeScript Basics', desc: 'Learn the fundamentals of TypeScript' },
    { title: 'React with TypeScript', desc: 'Build React apps with type safety' },
    { title: 'Node.js Backend', desc: 'Create APIs with Express and TypeScript' },
    { title: 'Testing Strategies', desc: 'Unit and integration testing patterns' },
    { title: 'Design Patterns', desc: 'Common patterns in TypeScript' },
    { title: 'Advanced Types', desc: 'Generics, mapped types, conditional types' },
];

function search(): void {
    const query = (document.getElementById('search') as HTMLInputElement).value.toLowerCase();
    const filtered = items.filter(i => i.title.toLowerCase().includes(query) || i.desc.toLowerCase().includes(query));
    document.getElementById('results')!.innerHTML = filtered.length
        ? filtered.map(i => `<div class="item"><div class="title">${highlight(i.title, query)}</div><div class="desc">${highlight(i.desc, query)}</div></div>`).join('')
        : '<div class="no-results">No results found</div>';
}

function highlight(text: string, query: string): string {
    if (!query) return text;
    return text.replace(new RegExp(`(${query})`, 'gi'), '<mark>$1</mark>');
}

search();
