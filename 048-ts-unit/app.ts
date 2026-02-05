const units: Record<string, Record<string, number>> = {
    length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.34, ft: 0.3048, in: 0.0254 },
    weight: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.453592, oz: 0.0283495 },
    temp: { c: 1 } // special handling
};
function updateUnits(): void {
    const type = (document.getElementById('type') as HTMLSelectElement).value;
    const opts = Object.keys(units[type]).map(u => `<option value="${u}">${u.toUpperCase()}</option>`).join('');
    document.getElementById('from')!.innerHTML = opts;
    document.getElementById('to')!.innerHTML = opts;
}
function convert(): void {
    const type = (document.getElementById('type') as HTMLSelectElement).value;
    const val = parseFloat((document.getElementById('val') as HTMLInputElement).value);
    const from = (document.getElementById('from') as HTMLSelectElement).value;
    const to = (document.getElementById('to') as HTMLSelectElement).value;
    let result: number;
    if (type === 'temp') {
        if (from === 'c' && to === 'f') result = val * 9 / 5 + 32;
        else if (from === 'f' && to === 'c') result = (val - 32) * 5 / 9;
        else result = val;
    } else {
        result = (val * units[type][from]) / units[type][to];
    }
    document.getElementById('result')!.textContent = `${result.toFixed(4)} ${to.toUpperCase()}`;
}
updateUnits(); convert();
