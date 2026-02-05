type Listener = (data: unknown) => void;

class EventEmitter {
    private events: Map<string, Set<Listener>> = new Map();

    on(event: string, listener: Listener): void {
        if (!this.events.has(event)) this.events.set(event, new Set());
        this.events.get(event)!.add(listener);
    }

    off(event: string, listener: Listener): void { this.events.get(event)?.delete(listener); }

    emit(event: string, data: unknown): void { this.events.get(event)?.forEach(fn => fn(data)); }
}

const emitter = new EventEmitter();

function log(id: string, msg: string): void {
    const div = document.createElement('div');
    div.textContent = msg;
    document.getElementById(id)!.prepend(div);
}

emitter.on('*', (d) => log('logger', `[${new Date().toLocaleTimeString()}] ${JSON.stringify(d)}`));
emitter.on('click', (d) => log('analytics', `📊 Click tracked: ${JSON.stringify(d)}`));
emitter.on('save', (d) => log('storage', `💾 Data saved: ${JSON.stringify(d)}`));

function emit(): void {
    const event = (document.getElementById('event') as HTMLInputElement).value || 'custom';
    const data = (document.getElementById('data') as HTMLInputElement).value || 'data';
    emitter.emit(event, { event, data, timestamp: Date.now() });
    emitter.emit('*', { event, data });
}
