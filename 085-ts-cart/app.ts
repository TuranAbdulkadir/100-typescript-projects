interface Product { id: number; name: string; price: number; }
interface CartItem extends Product { qty: number; }
const products: Product[] = [
    { id: 1, name: 'TypeScript Book', price: 29.99 },
    { id: 2, name: 'Mechanical Keyboard', price: 149.99 },
    { id: 3, name: 'Monitor Stand', price: 49.99 },
    { id: 4, name: 'USB Hub', price: 24.99 }
];
let cart: CartItem[] = [];

function render(): void {
    document.getElementById('products')!.innerHTML = products.map(p => `
    <div class="product"><div><h3>${p.name}</h3><span class="price">$${p.price.toFixed(2)}</span></div><button onclick="add(${p.id})">Add to Cart</button></div>
  `).join('');
    document.getElementById('cart')!.innerHTML = cart.map(i => `
    <div class="cart-item"><span>${i.name} x${i.qty}</span><span>$${(i.price * i.qty).toFixed(2)}</span></div>
  `).join('') || '<p>Cart is empty</p>';
    document.getElementById('total')!.textContent = cart.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2);
}

function add(id: number): void {
    const p = products.find(p => p.id === id)!;
    const item = cart.find(i => i.id === id);
    if (item) item.qty++; else cart.push({ ...p, qty: 1 });
    render();
}

function checkout(): void { if (cart.length) { alert('Order placed!'); cart = []; render(); } }
render();
