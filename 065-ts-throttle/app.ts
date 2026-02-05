function throttle<T extends (...args: unknown[]) => void>(fn: T, limit: number): (...args: Parameters<T>) => void {
    let lastRan: number | undefined;
    return (...args: Parameters<T>) => {
        if (!lastRan || Date.now() - lastRan >= limit) {
            fn(...args);
            lastRan = Date.now();
        }
    };
}

let normalCount = 0, throttledCount = 0;

function normalHandler(): void {
    normalCount++;
    document.getElementById('normal')!.textContent = normalCount.toString();
}

const throttledHandler = throttle(() => {
    throttledCount++;
    document.getElementById('throttled')!.textContent = throttledCount.toString();
}, 100);

document.getElementById('box')!.addEventListener('mousemove', () => {
    normalHandler();
    throttledHandler();
});
