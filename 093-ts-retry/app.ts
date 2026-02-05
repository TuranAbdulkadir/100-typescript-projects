function log(msg: string, cls: string): void {
    const div = document.createElement('div');
    div.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
    div.className = cls;
    document.getElementById('log')!.prepend(div);
}

async function fetchWithRetry<T>(fn: () => Promise<T>, maxRetries: number, delay = 1000): Promise<T> {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            log(`Attempt ${attempt}/${maxRetries}...`, 'retry');
            const result = await fn();
            log(`✅ Success on attempt ${attempt}!`, 'success');
            return result;
        } catch (e) {
            log(`❌ Attempt ${attempt} failed: ${e}`, 'error');
            if (attempt === maxRetries) throw e;
            await new Promise(r => setTimeout(r, delay * attempt));
        }
    }
    throw new Error('Max retries exceeded');
}

async function run(): Promise<void> {
    const failRate = parseInt((document.getElementById('failRate') as HTMLInputElement).value);
    const maxRetries = parseInt((document.getElementById('maxRetries') as HTMLInputElement).value);

    const fakeRequest = (): Promise<string> => new Promise((res, rej) => {
        setTimeout(() => Math.random() * 100 < failRate ? rej('Network error') : res('Data received'), 500);
    });

    try { await fetchWithRetry(fakeRequest, maxRetries); } catch (e) { log(`💥 All retries failed: ${e}`, 'error'); }
}
