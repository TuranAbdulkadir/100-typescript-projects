function compare(): void {
    const original = (document.getElementById('original') as HTMLTextAreaElement).value.split('\n');
    const modified = (document.getElementById('modified') as HTMLTextAreaElement).value.split('\n');

    const result: string[] = [];
    let i = 0, j = 0;

    while (i < original.length || j < modified.length) {
        if (i >= original.length) { result.push(`<div class="line add">+ ${modified[j]}</div>`); j++; }
        else if (j >= modified.length) { result.push(`<div class="line remove">- ${original[i]}</div>`); i++; }
        else if (original[i] === modified[j]) { result.push(`<div class="line same">  ${original[i]}</div>`); i++; j++; }
        else {
            if (modified.slice(j).includes(original[i])) { result.push(`<div class="line add">+ ${modified[j]}</div>`); j++; }
            else if (original.slice(i).includes(modified[j])) { result.push(`<div class="line remove">- ${original[i]}</div>`); i++; }
            else { result.push(`<div class="line remove">- ${original[i]}</div>`); result.push(`<div class="line add">+ ${modified[j]}</div>`); i++; j++; }
        }
    }
    document.getElementById('diff')!.innerHTML = result.join('');
}
compare();
