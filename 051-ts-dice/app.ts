const diceEmoji = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
const history: number[][] = [];
function roll(): void {
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    document.getElementById('dice')!.innerHTML = `<div class="die">${diceEmoji[d1 - 1]}</div><div class="die">${diceEmoji[d2 - 1]}</div>`;
    document.getElementById('total')!.textContent = `Total: ${d1 + d2}`;
    history.unshift([d1, d2]);
    document.getElementById('history')!.innerHTML = history.slice(0, 10).map(h => `<div>${h[0]} + ${h[1]} = ${h[0] + h[1]}</div>`).join('');
}
roll();
