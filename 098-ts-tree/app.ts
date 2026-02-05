interface TreeNode { name: string; type: 'folder' | 'file'; children?: TreeNode[]; }

const data: TreeNode = {
    name: 'src', type: 'folder', children: [
        {
            name: 'components', type: 'folder', children: [
                { name: 'Button.tsx', type: 'file' },
                { name: 'Card.tsx', type: 'file' },
                { name: 'Modal.tsx', type: 'file' }
            ]
        },
        {
            name: 'utils', type: 'folder', children: [
                { name: 'helpers.ts', type: 'file' },
                { name: 'api.ts', type: 'file' }
            ]
        },
        { name: 'App.tsx', type: 'file' },
        { name: 'index.ts', type: 'file' }
    ]
};

function renderNode(node: TreeNode): string {
    const icon = node.type === 'folder' ? '📁' : '📄';
    const cls = node.type === 'folder' ? 'folder' : 'file';
    if (node.type === 'file') return `<div class="node"><div class="node-content"><span class="toggle"></span><span class="${cls}">${icon} ${node.name}</span></div></div>`;
    return `<div class="node"><div class="node-content" onclick="toggle(this)"><span class="toggle">▶</span><span class="${cls}">${icon} ${node.name}</span></div><div class="children">${node.children?.map(renderNode).join('') || ''}</div></div>`;
}

function toggle(el: HTMLElement): void {
    const children = el.nextElementSibling as HTMLElement;
    const toggle = el.querySelector('.toggle')!;
    children.classList.toggle('open');
    toggle.textContent = children.classList.contains('open') ? '▼' : '▶';
}

document.getElementById('tree')!.innerHTML = renderNode(data);
