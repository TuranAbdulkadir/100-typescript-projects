// Flip cards are CSS-only, but we can add click toggle
document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', () => {
        const inner = card.querySelector('.flip-card-inner') as HTMLElement;
        const current = inner.style.transform;
        inner.style.transform = current === 'rotateY(180deg)' ? '' : 'rotateY(180deg)';
    });
});
