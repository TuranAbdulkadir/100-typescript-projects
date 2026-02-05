class ListNode { constructor(public val: number, public next: ListNode | null = null) { } }
class LinkedList {
    head: ListNode | null = null;
    addFirst(val: number): void { this.head = new ListNode(val, this.head); }
    addLast(val: number): void { if (!this.head) { this.head = new ListNode(val); return; } let n = this.head; while (n.next) n = n.next; n.next = new ListNode(val); }
    removeFirst(): void { if (this.head) this.head = this.head.next; }
    removeLast(): void { if (!this.head) return; if (!this.head.next) { this.head = null; return; } let n = this.head; while (n.next?.next) n = n.next; n.next = null; }
    toArray(): number[] { const r: number[] = []; let n = this.head; while (n) { r.push(n.val); n = n.next; } return r; }
}
const list = new LinkedList();
function render(): void { const arr = list.toArray(); document.getElementById('list')!.innerHTML = arr.map((v, i) => `<div class="node"><span class="val">${v}</span></div>${i < arr.length - 1 ? '<span class="arrow">→</span>' : ''}`).join(''); document.getElementById('info')!.textContent = `Size: ${arr.length}`; }
function addFirst(): void { const v = parseInt((document.getElementById('val') as HTMLInputElement).value); if (!isNaN(v)) { list.addFirst(v); render(); } }
function addLast(): void { const v = parseInt((document.getElementById('val') as HTMLInputElement).value); if (!isNaN(v)) { list.addLast(v); render(); } }
function removeFirst(): void { list.removeFirst(); render(); }
function removeLast(): void { list.removeLast(); render(); }
