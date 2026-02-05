let page: number = 0;
let loading: boolean = false;
const names = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry'];

function loadMore(): void {
    if (loading) return;
    loading = true;
    document.getElementById('loading')!.style.display = 'block';

    setTimeout(() => {
        const container = document.getElementById('container')!;
        for (let i = 0; i < 5; i++) {
            const n = page * 5 + i;
            container.innerHTML += `
        <div class="card">
          <div class="avatar"></div>
          <div class="content"><h3>${names[n % names.length]} #${n + 1}</h3><p>This is post number ${n + 1}. Scroll down to load more content automatically.</p></div>
        </div>
      `;
        }
        page++;
        loading = false;
        document.getElementById('loading')!.style.display = page >= 10 ? 'none' : 'block';
    }, 500);
}

window.addEventListener('scroll', () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) loadMore();
});

loadMore();
