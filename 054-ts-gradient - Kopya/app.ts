function update(): void {
    const c1 = (document.getElementById('c1') as HTMLInputElement).value;
    const c2 = (document.getElementById('c2') as HTMLInputElement).value;
    const angle = (document.getElementById('angle') as HTMLInputElement).value;
    const gradient = `linear-gradient(${angle}deg, ${c1}, ${c2})`;
    document.body.style.background = gradient;
    document.getElementById('code')!.textContent = `background: ${gradient};`;
}

function random(): void {
    const hex = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    (document.getElementById('c1') as HTMLInputElement).value = hex();
    (document.getElementById('c2') as HTMLInputElement).value = hex();
    (document.getElementById('angle') as HTMLInputElement).value = Math.floor(Math.random() * 360).toString();
    update();
}

function copy(): void {
    navigator.clipboard.writeText(document.getElementById('code')!.textContent!);
    document.getElementById('code')!.textContent = 'Copied!';
    setTimeout(update, 1000);
}
update();
