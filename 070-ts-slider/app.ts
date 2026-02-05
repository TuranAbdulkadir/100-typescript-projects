function update(): void {
    const h = (document.getElementById('hue') as HTMLInputElement).value;
    const s = (document.getElementById('sat') as HTMLInputElement).value;
    const l = (document.getElementById('light') as HTMLInputElement).value;

    document.getElementById('hueVal')!.textContent = h;
    document.getElementById('satVal')!.textContent = s + '%';
    document.getElementById('lightVal')!.textContent = l + '%';

    const color = `hsl(${h}, ${s}%, ${l}%)`;
    const preview = document.getElementById('preview')!;
    preview.style.background = color;
    preview.textContent = color;
    preview.style.color = parseInt(l) > 50 ? '#000' : '#fff';
}
update();
