import React, { useState } from 'react';
import { X, Star, ShoppingBag, Heart, Check, Facebook, Twitter, Instagram, Link as LinkIcon } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose, onAddToCart, isWishlisted, onToggleWishlist }) => {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [activeImage, setActiveImage] = useState<number>(0);

  if (!isOpen || !product) return null;

  // Reset selection when modal opens new product
  React.useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
      setActiveImage(0);
    }
  }, [product]);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X size={24} />
        </button>

        {/* Image Gallery */}
        <div className="w-full md:w-1/2 bg-gray-100 p-4 md:p-0">
          <div className="h-64 md:h-full w-full relative group">
            <img 
              src={product.images[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-cover md:rounded-l-2xl"
            />
            {/* Thumbnails Overlay */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-white/50 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-10 h-10 rounded-full overflow-hidden border-2 ${activeImage === idx ? 'border-black' : 'border-transparent'}`}
                >
                  <img src={img} className="w-full h-full object-cover" alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col">
          <div className="mb-4">
            <span className="text-sm text-gray-500 tracking-widest uppercase font-semibold">{product.category}</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 leading-tight">{product.name}</h2>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">
            {product.description}
          </p>
          
          {/* Social Sharing */}
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Share</span>
            <div className="flex gap-2">
              <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#1877F2] hover:text-white transition-colors">
                  <Facebook size={16} />
              </button>
              <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#000000] hover:text-white transition-colors">
                  <Twitter size={16} />
              </button>
              <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#E4405F] hover:text-white transition-colors">
                  <Instagram size={16} />
              </button>
              <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
                  <LinkIcon size={16} />
              </button>
            </div>
          </div>

          <div className="space-y-6 flex-grow">
            {/* Colors */}
            <div>
              <span className="text-sm font-bold text-gray-900 block mb-3">SELECT COLOR: <span className="text-gray-500 font-normal">{selectedColor}</span></span>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border border-gray-200 relative flex items-center justify-center transition-transform hover:scale-110 ${selectedColor === color ? 'ring-2 ring-offset-2 ring-black' : ''}`}
                    style={{ backgroundColor: color.toLowerCase() }}
                  >
                    {selectedColor === color && <Check size={14} className={color.toLowerCase() === 'white' ? 'text-black' : 'text-white'} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <span className="text-sm font-bold text-gray-900 block mb-3">SELECT SIZE</span>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedSize === size 
                        ? 'bg-black text-white shadow-lg' 
                        : 'bg-white border border-gray-200 text-gray-700 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                {product.oldPrice && (
                  <span className="ml-2 text-lg text-gray-400 line-through">${product.oldPrice.toFixed(2)}</span>
                )}
              </div>
              {product.tag && (
                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold uppercase">
                  {product.tag}
                </span>
              )}
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => {
                  onAddToCart(product, selectedSize, selectedColor);
                  onClose();
                }}
                className="flex-1 bg-black text-white py-4 rounded-xl font-bold hover:bg-neutral-800 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <ShoppingBag size={20} />
                Add to Cart
              </button>
              <button 
                onClick={() => onToggleWishlist(product)}
                className={`p-4 border rounded-xl hover:bg-gray-50 transition-colors ${isWishlisted ? 'border-red-500 text-red-500 bg-red-50' : 'border-gray-200 text-gray-600 hover:border-red-200 hover:text-red-500'}`}
              >
                <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};