interface Question { q: string; options: string[]; answer: number; }
const questions: Question[] = [
    { q: "TypeScript is developed by?", options: ["Google", "Microsoft", "Meta", "Apple"], answer: 1 },
    { q: "TS compiles to?", options: ["Java", "Python", "JavaScript", "C++"], answer: 2 },
    { q: "Type for any value?", options: ["void", "any", "null", "never"], answer: 1 },
    { q: "Interface defines?", options: ["Class", "Shape", "Function", "Variable"], answer: 1 },
    { q: "Strict mode catches?", options: ["Runtime errors", "Type errors", "Syntax errors", "All"], answer: 1 },
];
let current: number = 0, score: number = 0;

function render(): void {
    const quiz = document.getElementById('quiz')!;
    if (current >= questions.length) {
        quiz.innerHTML = `<h2>Quiz Complete!</h2><div class="score">${score}/${questions.length}</div><button onclick="restart()">Restart</button>`;
        return;
    }
    const q = questions[current];
    quiz.innerHTML = `
    <div class="progress"><div class="progress-bar" style="width:${(current / questions.length) * 100}%"></div></div>
    <h2>${q.q}</h2>
    ${q.options.map((o, i) => `<div class="option" onclick="answer(${i})">${o}</div>`).join('')}
  `;
}

function answer(i: number): void {
    const options = document.querySelectorAll('.option');
    const q = questions[current];
    options[q.answer].classList.add('correct');
    if (i === q.answer) score++;
    else options[i].classList.add('wrong');
    setTimeout(() => { current++; render(); }, 1000);
}

function restart(): void { current = 0; score = 0; render(); }
render();
