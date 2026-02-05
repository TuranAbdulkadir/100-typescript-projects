class LRUCache<K, V> {
    private cache = new Map<K, V>();
    constructor(private capacity: number) { }

    get(key: K): V | undefined {
        if (!this.cache.has(key)) return undefined;
        const val = this.cache.get(key)!;
        this.cache.delete(key);
        this.cache.set(key, val);
        return val;
    }

    set(key: K, val: V): void {
        if (this.cache.has(key)) this.cache.delete(key);
        else if (this.cache.size >= this.capacity) this.cache.delete(this.cache.keys().next().value);
        this.cache.set(key, val);
    }

    entries(): [K, V][] { return [...this.cache.entries()].reverse(); }
    size(): number { return this.cache.size; }
}

const cache = new LRUCache<string, string>(5);
let hits = 0, misses = 0;

function render(): void {
    document.getElementById('hits')!.textContent = hits.toString();
    document.getElementById('misses')!.textContent = misses.toString();
    document.getElementById('size')!.textContent = `${cache.size()}/5`;
    document.getElementById('cache')!.innerHTML = cache.entries().map(([k, v]) => `<div class="item"><span>${k}</span><span>${v}</span></div>`).join('') || '<div class="item">Cache empty</div>';
}

function get(): void {
    const key = (document.getElementById('key') as HTMLInputElement).value;
    const val = cache.get(key);
    if (val) hits++; else misses++;
    render();
    alert(val ? `Found: ${val}` : 'Not found');
}

function set(): void {
    const key = (document.getElementById('key') as HTMLInputElement).value;
    const val = (document.getElementById('val') as HTMLInputElement).value;
    if (key && val) { cache.set(key, val); render(); }
}
render();
