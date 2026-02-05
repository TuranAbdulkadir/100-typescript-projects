function test(): void {
    const pattern = (document.getElementById('pattern') as HTMLInputElement).value;
    const text = (document.getElementById('text') as HTMLTextAreaElement).value;
    const g = (document.getElementById('g') as HTMLInputElement).checked;
    const i = (document.getElementById('i') as HTMLInputElement).checked;
    const m = (document.getElementById('m') as HTMLInputElement).checked;

    try {
        const flags = (g ? 'g' : '') + (i ? 'i' : '') + (m ? 'm' : '');
        const regex = new RegExp(pattern, flags);
        const matches = text.match(regex);
        if (matches && matches.length) {
            document.getElementById('matches')!.innerHTML = `<strong>${matches.length} matches:</strong><br>` + matches.map(m => `<span class="match">${m}</span>`).join('');
        } else {
            document.getElementById('matches')!.textContent = 'No matches';
        }
    } catch (e) {
        document.getElementById('matches')!.innerHTML = `<span class="error">Invalid regex: ${e}</span>`;
    }
}
