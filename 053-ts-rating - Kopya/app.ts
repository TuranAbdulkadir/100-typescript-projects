let rating = 0;
const labels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

function render(): void {
    document.getElementById('stars')!.innerHTML = [1, 2, 3, 4, 5].map(i =>
        `<span class="star ${i <= rating ? 'active' : ''}" onclick="rate(${i})" onmouseover="hover(${i})" onmouseout="render()">★</span>`
    ).join('');
    document.getElementById('rating')!.textContent = rating ? `${rating}/5 - ${labels[rating]}` : 'Select a rating';
}

function rate(r: number): void { rating = r; render(); }
function hover(r: number): void {
    document.querySelectorAll('.star').forEach((s, i) => s.classList.toggle('active', i < r));
}
render();
