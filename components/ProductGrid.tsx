import React from 'react';
import { Eye, Heart, Share2 } from 'lucide-react';
import { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  onOpenProduct: (product: Product) => void;
  wishlistItems: number[];
  onToggleWishlist: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onOpenProduct, wishlistItems, onToggleWishlist }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
      {products.map((product) => {
        const isWishlisted = wishlistItems.includes(product.id);
        
        return (
          <div key={product.id} className="group cursor-pointer" onClick={() => onOpenProduct(product)}>
            {/* Image Container */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gray-100 mb-4">
              <img 
                src={product.images[0]} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Secondary Image on Hover */}
              {product.images[1] && (
                 <img 
                 src={product.images[1]} 
                 alt={product.name} 
                 className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
               />
              )}
              
              {/* Tag Badge */}
              {product.tag && (
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-black text-[10px] font-bold px-3 py-1 uppercase tracking-wider shadow-sm">
                  {product.tag}
                </div>
              )}

              {/* Hover Actions */}
              <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-10 group-hover:translate-x-0 transition-transform duration-300">
                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                    }}
                    className={`bg-white p-2 rounded-full shadow hover:bg-black hover:text-white transition-colors ${isWishlisted ? 'text-red-500 hover:text-red-400' : 'text-gray-900'}`}
                    title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                >
                  <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
                
                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        // Placeholder for share functionality
                    }}
                    className="bg-white p-2 rounded-full shadow hover:bg-black hover:text-white transition-colors text-gray-900"
                    title="Share"
                >
                  <Share2 size={18} />
                </button>
              </div>

              {/* Quick View Button */}
              <div className="absolute inset-x-4 bottom-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenProduct(product);
                  }}
                  className="w-full bg-white/90 backdrop-blur-md text-black py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all shadow-lg"
                >
                  <Eye size={18} />
                  Quick View
                </button>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-1">
              <div className="flex justify-between items-start">
                 <h3 className="font-semibold text-gray-900 text-base leading-tight group-hover:text-gray-600 transition-colors">
                   {product.name}
                 </h3>
              </div>
              <p className="text-sm text-gray-500">{product.category}</p>
              <div className="flex items-center gap-3 pt-1">
                <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
                {product.oldPrice && (
                  <span className="text-sm text-gray-400 line-through">${product.oldPrice.toFixed(2)}</span>
                )}
              </div>
              
              {/* Color Preview Dots (Cosmetic) */}
              <div className="flex gap-1 pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {product.colors.slice(0, 3).map(c => (
                    <div key={c} className="w-3 h-3 rounded-full border border-gray-200" style={{ backgroundColor: c }} />
                  ))}
                  {product.colors.length > 3 && <span className="text-[10px] text-gray-400">+More</span>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};