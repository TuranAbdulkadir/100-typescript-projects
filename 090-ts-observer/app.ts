type Observer = (message: string) => void;

class Publisher {
    private observers: Map<string, Observer> = new Map();

    subscribe(name: string, fn: Observer): void { this.observers.set(name, fn); }
    unsubscribe(name: string): void { this.observers.delete(name); }
    notify(message: string): void { this.observers.forEach(fn => fn(message)); }
}

const publisher = new Publisher();

function log(id: string, message: string): void {
    const div = document.createElement('div');
    div.textContent = `${new Date().toLocaleTimeString()} - ${message}`;
    document.getElementById(id)!.prepend(div);
}

publisher.subscribe('mobile', (msg) => log('mobile', `📱 ${msg}`));
publisher.subscribe('desktop', (msg) => log('desktop', `💻 ${msg}`));
publisher.subscribe('email', (msg) => log('email', `📧 ${msg}`));

function publish(): void {
    const message = (document.getElementById('message') as HTMLInputElement).value;
    if (message) { publisher.notify(message); (document.getElementById('message') as HTMLInputElement).value = ''; }
}
