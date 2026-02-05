// 🎉 Project 100: Mini Reactive Framework
type State = Record<string, unknown>;
type RenderFn = (state: State) => string;

function createStore<T extends State>(initial: T) {
    let state = { ...initial };
    const listeners: (() => void)[] = [];
    return {
        getState: () => state,
        setState: (partial: Partial<T>) => { state = { ...state, ...partial }; listeners.forEach(fn => fn()); },
        subscribe: (fn: () => void) => { listeners.push(fn); }
    };
}

function mount(el: HTMLElement, store: ReturnType<typeof createStore>, render: RenderFn) {
    const update = () => { el.innerHTML = render(store.getState()); };
    store.subscribe(update);
    update();
}

// App
interface Todo { id: number; text: string; done: boolean; }
interface AppState { count: number; todos: Todo[]; }

const store = createStore<AppState>({ count: 0, todos: [] });

const render: RenderFn = (state) => `
  <h1>🚀 Mini Framework</h1>
  <div class="counter">${state.count}</div>
  <div class="controls">
    <button onclick="store.setState({ count: store.getState().count - 1 })">−</button>
    <button onclick="store.setState({ count: store.getState().count + 1 })">+</button>
  </div>
  <div class="todos">
    <div class="todo-input">
      <input id="todoInput" placeholder="Add todo...">
      <button onclick="addTodo()">Add</button>
    </div>
    ${(state.todos as Todo[]).map(t => `
      <div class="todo ${t.done ? 'done' : ''}" onclick="toggleTodo(${t.id})">
        <span>${t.text}</span>
        <button onclick="event.stopPropagation();removeTodo(${t.id})">×</button>
      </div>
    `).join('')}
  </div>
`;

function addTodo(): void {
    const input = document.getElementById('todoInput') as HTMLInputElement;
    if (input.value) {
        const todos = [...store.getState().todos, { id: Date.now(), text: input.value, done: false }];
        store.setState({ todos });
    }
}

function toggleTodo(id: number): void {
    const todos = store.getState().todos.map((t: Todo) => t.id === id ? { ...t, done: !t.done } : t);
    store.setState({ todos });
}

function removeTodo(id: number): void {
    const todos = store.getState().todos.filter((t: Todo) => t.id !== id);
    store.setState({ todos });
}

mount(document.getElementById('app')!, store, render);
