interface Route { path: string; component: () => string; }
const routes: Route[] = [
    { path: '/', component: () => '<div class="page"><h1>🏠 Home</h1><p>Welcome to the SPA Router!</p></div>' },
    { path: '/about', component: () => '<div class="page"><h1>ℹ️ About</h1><p>This is a simple TypeScript router.</p></div>' },
    { path: '/contact', component: () => '<div class="page"><h1>📧 Contact</h1><p>Email: hello@example.com</p></div>' },
];

function navigate(path: string): void {
    window.location.hash = path;
}

function render(): void {
    const path = window.location.hash.slice(1) || '/';
    const route = routes.find(r => r.path === path) || routes[0];
    document.getElementById('content')!.innerHTML = route.component();
    document.querySelectorAll('nav a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + path);
    });
}

window.addEventListener('hashchange', render);
render();
