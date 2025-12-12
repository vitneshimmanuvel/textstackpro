import React, { useState } from 'react';
import { ShoppingCart, Minus, Plus, Trash2, CreditCard, ScanLine } from 'lucide-react';
import { RetailProduct, CartItem } from '../../types';

const PRODUCTS: RetailProduct[] = [
    { id: 'P-001', name: 'Cotton Bed Sheet (King)', category: 'Home Textile', price: 45.00, stock: 50, image: 'https://picsum.photos/seed/bed/200/200' },
    { id: 'P-002', name: 'Silk Scarf - Floral', category: 'Accessories', price: 25.00, stock: 120, image: 'https://picsum.photos/seed/scarf/200/200' },
    { id: 'P-003', name: 'Linen Shirt (Blue)', category: 'Apparel', price: 35.00, stock: 80, image: 'https://picsum.photos/seed/shirt/200/200' },
    { id: 'P-004', name: 'Denim Fabric (per meter)', category: 'Fabric', price: 12.00, stock: 500, image: 'https://picsum.photos/seed/denim/200/200' },
    { id: 'P-005', name: 'Curtain Set (Velvet)', category: 'Home Textile', price: 80.00, stock: 20, image: 'https://picsum.photos/seed/curtain/200/200' },
    { id: 'P-006', name: 'Woolen Rug', category: 'Home Decor', price: 150.00, stock: 10, image: 'https://picsum.photos/seed/rug/200/200' },
];

export const RetailPOS: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState('');

  const addToCart = (product: RetailProduct) => {
    setCart(prev => {
        const existing = prev.find(item => item.id === product.id);
        if (existing) {
            return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
        }
        return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
        if (item.id === id) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : item;
        }
        return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="flex h-full bg-slate-100 overflow-hidden">
        {/* Product Grid */}
        <div className="flex-1 p-6 overflow-y-auto">
            <header className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Retail POS</h2>
                    <p className="text-slate-500">Store: TX-Mumbai-01 | Register: 04</p>
                </div>
                <div className="relative w-96">
                    <ScanLine className="absolute left-3 top-3 text-slate-400" size={20} />
                    <input 
                        type="text" 
                        placeholder="Scan Barcode or Search Product..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-blue-500"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </header>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {PRODUCTS.filter(p => p.name.toLowerCase().includes(search.toLowerCase())).map(product => (
                    <div key={product.id} className="bg-white rounded-xl shadow-sm p-3 hover:shadow-md transition-shadow cursor-pointer" onClick={() => addToCart(product)}>
                        <div className="h-32 bg-slate-100 rounded-lg mb-3 overflow-hidden">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <h4 className="font-bold text-slate-800 text-sm truncate">{product.name}</h4>
                        <div className="flex justify-between items-center mt-1">
                            <span className="text-blue-600 font-bold">${product.price}</span>
                            <span className="text-xs text-slate-400">{product.stock} in stock</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Cart Sidebar */}
        <div className="w-96 bg-white shadow-xl flex flex-col h-full border-l border-slate-200">
            <div className="p-4 border-b border-slate-100 font-bold text-lg flex items-center gap-2">
                <ShoppingCart /> Current Order
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cart.length === 0 ? (
                    <div className="text-center text-slate-400 mt-10">
                        <p>Cart is empty</p>
                        <p className="text-sm">Scan items to begin</p>
                    </div>
                ) : (
                    cart.map(item => (
                        <div key={item.id} className="flex gap-3 items-center">
                            <div className="w-12 h-12 bg-slate-100 rounded overflow-hidden">
                                <img src={item.image} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <h5 className="font-bold text-sm text-slate-800 line-clamp-1">{item.name}</h5>
                                <p className="text-blue-600 text-sm font-bold">${item.price * item.qty}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={(e) => {e.stopPropagation(); updateQty(item.id, -1)}} className="p-1 hover:bg-slate-100 rounded"><Minus size={14}/></button>
                                <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
                                <button onClick={(e) => {e.stopPropagation(); updateQty(item.id, 1)}} className="p-1 hover:bg-slate-100 rounded"><Plus size={14}/></button>
                            </div>
                            <button onClick={(e) => {e.stopPropagation(); removeFromCart(item.id)}} className="text-red-400 hover:text-red-600"><Trash2 size={16}/></button>
                        </div>
                    ))
                )}
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200">
                <div className="flex justify-between mb-2">
                    <span className="text-slate-500">Subtotal</span>
                    <span className="font-bold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-4">
                    <span className="text-slate-500">Tax (10%)</span>
                    <span className="font-bold">${(total * 0.1).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-slate-900 mb-6">
                    <span>Total</span>
                    <span>${(total * 1.1).toFixed(2)}</span>
                </div>
                
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-200">
                    <CreditCard /> Checkout
                </button>
            </div>
        </div>
    </div>
  );
};
