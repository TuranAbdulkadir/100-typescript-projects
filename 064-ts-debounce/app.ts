function debounce<T extends (...args: unknown[]) => void>(fn: T, delay: number): (...args: Parameters<T>) => void {
    let timer: number | undefined;
    return (...args: Parameters<T>) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay) as unknown as number;
    };
}

let normalCount = 0, debouncedCount = 0;

function log(msg: string): void {
    const div = document.createElement('div');
    div.textContent = `${new Date().toLocaleTimeString()} - ${msg}`;
    document.getElementById('log')!.prepend(div);
}

function normalHandler(val: string): void {
    normalCount++;
    document.getElementById('normal')!.textContent = normalCount.toString();
    log(`Normal: "${val}"`);
}

const debouncedHandler = debounce((val: string) => {
    debouncedCount++;
    document.getElementById('debounced')!.textContent = debouncedCount.toString();
    log(`Debounced: "${val}"`);
}, 500);

document.getElementById('input')!.addEventListener('input', (e) => {
    const val = (e.target as HTMLInputElement).value;
    normalHandler(val);
    debouncedHandler(val);
});
