function set(p: number): void {
    const bar = document.getElementById('bar')!;
    bar.style.width = p + '%';
    bar.textContent = p + '%';
}

function simulate(): void {
    let p = 0;
    set(0);
    const interval = setInterval(() => {
        p += Math.floor(Math.random() * 10) + 1;
        if (p >= 100) { p = 100; clearInterval(interval); }
        set(p);
    }, 200);
}
