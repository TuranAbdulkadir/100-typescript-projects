function openModal(): void { document.getElementById('overlay')!.classList.add('show'); }
function closeModal(): void { document.getElementById('overlay')!.classList.remove('show'); }
document.addEventListener('keydown', (e) => e.key === 'Escape' && closeModal());
