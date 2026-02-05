const choices = ['🪨', '📄', '✂️'];
let you = 0, cpu = 0;

function play(yours: string): void {
    const cpuChoice = choices[Math.floor(Math.random() * 3)];
    document.getElementById('yourHand')!.textContent = yours;
    document.getElementById('cpuHand')!.textContent = cpuChoice;

    let result: string;
    if (yours === cpuChoice) result = "It's a tie!";
    else if ((yours === '🪨' && cpuChoice === '✂️') || (yours === '📄' && cpuChoice === '🪨') || (yours === '✂️' && cpuChoice === '📄')) {
        result = 'You win! 🎉'; you++;
    } else { result = 'CPU wins! 💻'; cpu++; }

    document.getElementById('result')!.textContent = result;
    document.getElementById('you')!.textContent = you.toString();
    document.getElementById('cpu')!.textContent = cpu.toString();
}
