interface Quote { text: string; author: string; }
const quotes: Quote[] = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
    { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
    { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
    { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
    { text: "Any fool can write code that a computer can understand.", author: "Martin Fowler" },
];
function newQuote(): void {
    const q = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('quote')!.textContent = `"${q.text}"`;
    document.getElementById('author')!.textContent = `— ${q.author}`;
}
