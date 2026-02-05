function count(): void {
    const text = (document.getElementById('text') as HTMLTextAreaElement).value;
    document.getElementById('chars')!.textContent = text.length.toString();
    document.getElementById('words')!.textContent = text.trim() ? text.trim().split(/\s+/).length.toString() : '0';
    document.getElementById('sentences')!.textContent = text.split(/[.!?]+/).filter(s => s.trim()).length.toString();
    document.getElementById('paragraphs')!.textContent = text.split(/\n\n+/).filter(p => p.trim()).length.toString();
}
