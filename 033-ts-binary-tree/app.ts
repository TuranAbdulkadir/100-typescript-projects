class TreeNode { constructor(public val: number, public left: TreeNode | null = null, public right: TreeNode | null = null) { } }
let root: TreeNode | null = null;

function insertNode(node: TreeNode | null, val: number): TreeNode {
    if (!node) return new TreeNode(val);
    if (val < node.val) node.left = insertNode(node.left, val);
    else node.right = insertNode(node.right, val);
    return node;
}

function insert(): void { const v = parseInt((document.getElementById('val') as HTMLInputElement).value); if (!isNaN(v)) { root = insertNode(root, v); render(); } }

function getLevels(node: TreeNode | null, level = 0, levels: (number | null)[][] = []): (number | null)[][] {
    if (!levels[level]) levels[level] = [];
    levels[level].push(node ? node.val : null);
    if (level < 4) { getLevels(node?.left || null, level + 1, levels); getLevels(node?.right || null, level + 1, levels); }
    return levels;
}

function render(): void {
    if (!root) { document.getElementById('tree')!.innerHTML = '<p>Tree is empty</p>'; return; }
    const levels = getLevels(root);
    document.getElementById('tree')!.innerHTML = levels.map(l => `<div class="level">${l.map(v => v !== null ? `<div class="node">${v}</div>` : '<div style="width:50px"></div>').join('')}</div>`).join('');
}

function inOrder(node: TreeNode | null, result: number[] = []): number[] { if (node) { inOrder(node.left, result); result.push(node.val); inOrder(node.right, result); } return result; }
function preOrder(node: TreeNode | null, result: number[] = []): number[] { if (node) { result.push(node.val); preOrder(node.left, result); preOrder(node.right, result); } return result; }
function traverseInOrder(): void { document.getElementById('info')!.textContent = `In-Order: ${inOrder(root).join(' → ')}`; }
function traversePreOrder(): void { document.getElementById('info')!.textContent = `Pre-Order: ${preOrder(root).join(' → ')}`; }
