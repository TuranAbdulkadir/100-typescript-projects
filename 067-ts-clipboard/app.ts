async function copy(): Promise<void> {
    const text = (document.getElementById('text') as HTMLTextAreaElement).value;
    try {
        await navigator.clipboard.writeText(text);
        document.getElementById('status')!.textContent = '✅ Copied to clipboard!';
    } catch { document.getElementById('status')!.textContent = '❌ Failed to copy'; }
}

async function paste(): Promise<void> {
    try {
        const text = await navigator.clipboard.readText();
        (document.getElementById('text') as HTMLTextAreaElement).value = text;
        document.getElementById('status')!.textContent = '✅ Pasted from clipboard!';
    } catch { document.getElementById('status')!.textContent = '❌ Failed to paste (permission denied)'; }
}
