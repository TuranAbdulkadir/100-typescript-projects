function generate(): void {
    const length = parseInt((document.getElementById('length') as HTMLInputElement).value);
    const upper = (document.getElementById('upper') as HTMLInputElement).checked;
    const numbers = (document.getElementById('numbers') as HTMLInputElement).checked;
    const symbols = (document.getElementById('symbols') as HTMLInputElement).checked;

    let chars = 'abcdefghijklmnopqrstuvwxyz';
    if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (numbers) chars += '0123456789';
    if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }
    document.getElementById('password')!.textContent = password;
}

function copy(): void {
    const password = document.getElementById('password')!.textContent!;
    navigator.clipboard.writeText(password);
    alert('Copied!');
}

generate();
