type ToastType = 'success' | 'error' | 'warning' | 'info';
const icons: Record<ToastType, string> = { success: '✓', error: '✗', warning: '⚠', info: 'ℹ' };
const colors: Record<ToastType, string> = { success: '#27ae60', error: '#e74c3c', warning: '#f39c12', info: '#3498db' };

function toast(message: string, type: ToastType = 'info'): void {
    const container = document.getElementById('toasts')!;
    const div = document.createElement('div');
    div.className = 'toast';
    div.style.background = colors[type];
    div.innerHTML = `<span>${icons[type]}</span> ${message}`;
    container.appendChild(div);

    setTimeout(() => {
        div.classList.add('hide');
        setTimeout(() => div.remove(), 300);
    }, 3000);
}
