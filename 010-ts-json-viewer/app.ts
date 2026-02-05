function jsonToHtml(obj: unknown, key?: string): string {
    if (obj === null) return `${key ? `<span class="key">"${key}"</span>: ` : ''}<span class="null">null</span>`;
    if (typeof obj === 'string') return `${key ? `<span class="key">"${key}"</span>: ` : ''}<span class="string">"${obj}"</span>`;
    if (typeof obj === 'number') return `${key ? `<span class="key">"${key}"</span>: ` : ''}<span class="number">${obj}</span>`;
    if (typeof obj === 'boolean') return `${key ? `<span class="key">"${key}"</span>: ` : ''}<span class="bool">${obj}</span>`;

    if (Array.isArray(obj)) {
        const items = obj.map((v, i) => `<div>${jsonToHtml(v)},</div>`).join('');
        return `${key ? `<span class="key">"${key}"</span>: ` : ''}<span class="collapsible" onclick="this.classList.toggle('collapsed')"><span class="bracket">[</span></span><div class="children">${items}</div><span class="bracket">]</span>`;
    }

    if (typeof obj === 'object') {
        const entries = Object.entries(obj as Record<string, unknown>).map(([k, v]) => `<div>${jsonToHtml(v, k)},</div>`).join('');
        return `${key ? `<span class="key">"${key}"</span>: ` : ''}<span class="collapsible" onclick="this.classList.toggle('collapsed')"><span class="bracket">{</span></span><div class="children">${entries}</div><span class="bracket">}</span>`;
    }
    return String(obj);
}

function parse(): void {
    const input = (document.getElementById('input') as HTMLTextAreaElement).value;
    try {
        const json = JSON.parse(input);
        document.getElementById('tree')!.innerHTML = jsonToHtml(json);
    } catch (e) {
        document.getElementById('tree')!.innerHTML = `<span class="error">Invalid JSON: ${e}</span>`;
    }
}

parse();
