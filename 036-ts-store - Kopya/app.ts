type Listener<T> = (state: T) => void;
class Store<T> {
    private listeners: Listener<T>[] = [];
    constructor(private state: T) { }
    getState(): T { return this.state; }
    setState(partial: Partial<T>): void { this.state = { ...this.state, ...partial }; this.listeners.forEach(l => l(this.state)); }
    subscribe(listener: Listener<T>): () => void { this.listeners.push(listener); return () => { this.listeners = this.listeners.filter(l => l !== listener); }; }
}

interface AppState { count: number; name: string; }
const store = new Store<AppState>({ count: 0, name: 'Anonymous' });

function render(state: AppState): void {
    document.getElementById('state')!.textContent = JSON.stringify(state, null, 2);
}

store.subscribe(render);
render(store.getState());

function inc(): void { store.setState({ count: store.getState().count + 1 }); }
function dec(): void { store.setState({ count: store.getState().count - 1 }); }
function setName(): void { store.setState({ name: (document.getElementById('name') as HTMLInputElement).value || 'Anonymous' }); }
function reset(): void { store.setState({ count: 0, name: 'Anonymous' }); }
