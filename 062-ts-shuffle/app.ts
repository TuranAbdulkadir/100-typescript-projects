let cards = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

function fisherYates<T>(arr: T[]): T[] {
    const result = [...arr];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function render(): void {
    document.getElementById('cards')!.innerHTML = cards.map(c => `<div class="card">${c}</div>`).join('');
}

function shuffle(): void {
    cards = fisherYates(cards);
    render();
}
render();
