let arr: number[] = [];
function generate(): void { arr = Array(30).fill(0).map(() => Math.floor(Math.random() * 250) + 20); render(); }
function render(comparing: number[] = [], sorted: number[] = []): void {
    document.getElementById('bars')!.innerHTML = arr.map((v, i) => `<div class="bar ${comparing.includes(i) ? 'comparing' : ''} ${sorted.includes(i) ? 'sorted' : ''}" style="height:${v}px"></div>`).join('');
}

async function sort(): Promise<void> {
    const algo = (document.getElementById('algo') as HTMLSelectElement).value;
    if (algo === 'Bubble Sort') await bubbleSort();
    else if (algo === 'Selection Sort') await selectionSort();
    else await insertionSort();
}

async function bubbleSort(): Promise<void> {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            render([j, j + 1]); await delay(30);
            if (arr[j] > arr[j + 1]) [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        }
    }
    render([], arr.map((_, i) => i));
}

async function selectionSort(): Promise<void> {
    for (let i = 0; i < arr.length; i++) {
        let min = i;
        for (let j = i + 1; j < arr.length; j++) { render([min, j]); await delay(30); if (arr[j] < arr[min]) min = j; }
        [arr[i], arr[min]] = [arr[min], arr[i]];
    }
    render([], arr.map((_, i) => i));
}

async function insertionSort(): Promise<void> {
    for (let i = 1; i < arr.length; i++) {
        let j = i;
        while (j > 0 && arr[j - 1] > arr[j]) { render([j - 1, j]); await delay(30);[arr[j], arr[j - 1]] = [arr[j - 1], arr[j]]; j--; }
    }
    render([], arr.map((_, i) => i));
}

const delay = (ms: number) => new Promise(r => setTimeout(r, ms));
generate();
