function toggle(header: HTMLElement): void {
    const item = header.parentElement!;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
}
