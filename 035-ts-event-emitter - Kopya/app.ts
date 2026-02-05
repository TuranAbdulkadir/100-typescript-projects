type Listener = (data: unknown) => void;
class EventEmitter {
    private events: Map<string, Listener[]> = new Map();
    on(event: string, listener: Listener): void { if (!this.events.has(event)) this.events.set(event, []); this.events.get(event)!.push(listener); }
    emit(event: string, data: unknown): void { this.events.get(event)?.forEach(l => l(data)); }
    off(event: string, listener: Listener): void { const arr = this.events.get(event); if (arr) { const i = arr.indexOf(listener); if (i > -1) arr.splice(i, 1); } }
}

const emitter = new EventEmitter();
const subscribed: string[] = [];

function log(type: string, event: string, data: string): void {
    const div = document.createElement('div');
    div.className = 'entry';
    div.innerHTML = `<span class="time">${new Date().toLocaleTimeString()}</span> <span class="event">[${type}] ${event}</span> <span class="data">${data}</span>`;
    document.getElementById('log')!.prepend(div);
}

function emit(): void {
    const event = (document.getElementById('event') as HTMLInputElement).value;
    const data = (document.getElementById('data') as HTMLInputElement).value;
    if (event) { emitter.emit(event, data); log('EMIT', event, data); }
}

function subscribe(): void {
    const event = (document.getElementById('event') as HTMLInputElement).value;
    if (event && !subscribed.includes(event)) {
        subscribed.push(event);
        emitter.on(event, (d) => log('RECEIVED', event, String(d)));
        log('SUBSCRIBED', event, '');
    }
}
