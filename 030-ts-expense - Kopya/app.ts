interface Transaction { id: number; desc: string; amount: number; type: 'income' | 'expense'; }
let transactions: Transaction[] = JSON.parse(localStorage.getItem('transactions') || '[]');

function save(): void { localStorage.setItem('transactions', JSON.stringify(transactions)); }

function render(): void {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    document.getElementById('balance')!.textContent = `$${(income - expense).toFixed(2)}`;
    document.getElementById('income')!.textContent = `$${income.toFixed(2)}`;
    document.getElementById('expenseTotal')!.textContent = `$${expense.toFixed(2)}`;
    document.getElementById('list')!.innerHTML = transactions.map(t =>
        `<div class="item ${t.type}-item"><span>${t.desc}</span><span>${t.type === 'income' ? '+' : '-'}$${t.amount.toFixed(2)}</span></div>`
    ).join('');
}

function add(): void {
    const desc = (document.getElementById('desc') as HTMLInputElement).value;
    const amount = parseFloat((document.getElementById('amount') as HTMLInputElement).value);
    const type = (document.getElementById('type') as HTMLSelectElement).value as 'income' | 'expense';
    if (!desc || isNaN(amount)) return;
    transactions.unshift({ id: Date.now(), desc, amount, type });
    (document.getElementById('desc') as HTMLInputElement).value = '';
    (document.getElementById('amount') as HTMLInputElement).value = '';
    save(); render();
}
render();
