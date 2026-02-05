const rates: Record<string, number> = { USD: 1, EUR: 0.92, GBP: 0.79, TRY: 32.5, JPY: 149.5 };
function convert(): void {
    const amount = parseFloat((document.getElementById('amount') as HTMLInputElement).value) || 0;
    const from = (document.getElementById('from') as HTMLSelectElement).value;
    const to = (document.getElementById('to') as HTMLSelectElement).value;
    const result = (amount / rates[from]) * rates[to];
    document.getElementById('result')!.textContent = `${result.toFixed(2)} ${to}`;
}
function swap(): void {
    const from = document.getElementById('from') as HTMLSelectElement;
    const to = document.getElementById('to') as HTMLSelectElement;
    [from.value, to.value] = [to.value, from.value];
    convert();
}
convert();
