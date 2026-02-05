function show(btn: HTMLElement, pos: string): void {
    btn.querySelector('.tooltip')?.classList.add('show');
}
function hide(btn: HTMLElement): void {
    btn.querySelector('.tooltip')?.classList.remove('show');
}
