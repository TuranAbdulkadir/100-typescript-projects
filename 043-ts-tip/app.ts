let tipPercent = 15;
function setTip(p: number): void {
    tipPercent = p;
    document.querySelectorAll('.tips button').forEach(b => b.classList.remove('active'));
    (event?.target as HTMLElement)?.classList.add('active');
    calc();
}
function calc(): void {
    const bill = parseFloat((document.getElementById('bill') as HTMLInputElement).value) || 0;
    const people = parseInt((document.getElementById('people') as HTMLInputElement).value) || 1;
    const tip = bill * (tipPercent / 100);
    const total = bill + tip;
    document.getElementById('tip')!.textContent = `$${tip.toFixed(2)}`;
    document.getElementById('per')!.textContent = `$${(total / people).toFixed(2)}`;
    document.getElementById('total')!.textContent = `$${total.toFixed(2)}`;
}
