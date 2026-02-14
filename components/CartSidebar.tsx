import React from 'react';
import { X, Trash2, ArrowRight, Truck } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: number) => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, items, onRemove }) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const FREE_SHIPPING_THRESHOLD = 150;
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full transform transition-transform duration-300">
          
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">Shopping Bag ({items.length})</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Free Shipping Bar */}
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
             <div className="flex items-center gap-2 mb-2 text-sm">
                <Truck size={16} className="text-gray-700" />
                {remaining > 0 ? (
                    <span>Spend <span className="font-bold text-black">${remaining.toFixed(2)}</span> more for Free Shipping</span>
                ) : (
                    <span className="font-bold text-green-600">You've unlocked FREE Shipping!</span>
                )}
             </div>
             <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                 <div 
                    className="h-full bg-black transition-all duration-500 ease-out" 
                    style={{ width: `${progress}%` }}
                 />
             </div>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                  <ArrowRight size={32} className="text-gray-400" />
                </div>
                <p className="text-gray-500 font-medium">Your bag is empty.</p>
                <button onClick={onClose} className="text-red-600 font-semibold hover:underline">
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 line-clamp-2">{item.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">{item.category} • {item.selectedSize} • {item.selectedColor}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold">${item.price.toFixed(2)} <span className="text-xs font-normal text-gray-500">x{item.quantity}</span></span>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-gray-100 p-6 bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-xl font-bold text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <button className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2">
                Checkout Now <ArrowRight size={20} />
              </button>
              <p className="text-xs text-center text-gray-500 mt-3">
                Shipping & taxes calculated at checkout.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};