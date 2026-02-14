import React from 'react';
import { ArrowRight, MoveRight } from 'lucide-react';
import { Category } from '../types';

interface CategorySectionProps {
  onSelectCategory: (cat: Category) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ onSelectCategory }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-red-500 font-bold tracking-widest text-xs md:text-sm uppercase flex items-center gap-2">
            <span className="w-8 h-[2px] bg-red-500 inline-block"></span>
            Curated Collections
          </span>
          <h2 className="text-3xl md:text-5xl font-black mt-3 text-gray-900 tracking-tight leading-none">
            SHOP BY CATEGORY
          </h2>
        </div>
        <button 
            onClick={() => onSelectCategory('ALL')}
            className="group hidden md:flex items-center gap-2 font-bold text-sm border-b-2 border-transparent hover:border-black pb-1 transition-all"
        >
          VIEW ALL COLLECTIONS 
          <MoveRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Standard Bento Grid Layout */}
      {/* 
        Grid Setup: 4 Columns.
        Desktop Height: Fixed to ensure layout stability (e.g. 600px total).
      */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:h-[600px]">
         
         {/* Women: Left Half (2 cols wide, 2 rows tall) - Full Height */}
         <div 
            onClick={() => onSelectCategory('WOMEN')}
            className="relative group overflow-hidden rounded-3xl cursor-pointer md:col-span-2 md:row-span-2 min-h-[400px] md:min-h-0"
         >
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop" 
              alt="Women" 
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity" />
            
            <div className="absolute bottom-0 left-0 p-8 w-full">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-xs font-medium text-white mb-3">
                    450+ New Items
                </span>
                <h3 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-wider mb-3">
                    Women
                </h3>
                <p className="text-gray-200 max-w-sm text-sm mb-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 hidden md:block">
                    Explore elegant dresses, chic tops, and accessories designed for the modern woman.
                </p>
                <div className="flex items-center gap-3 text-white font-bold tracking-wide group/btn">
                    <span className="border-b border-white pb-1">Shop Collection</span>
                    <div className="bg-white text-black rounded-full p-2 transform group-hover/btn:translate-x-2 transition-transform">
                        <ArrowRight size={16} />
                    </div>
                </div>
            </div>
         </div>

         {/* Men: Top Right (2 cols wide, 1 row tall) - Landscape */}
         <div 
            onClick={() => onSelectCategory('MEN')}
            className="relative group overflow-hidden rounded-3xl cursor-pointer md:col-span-2 md:row-span-1 min-h-[250px] md:min-h-0"
         >
            <img 
              src="https://images.unsplash.com/photo-1488161628813-99c974fc5bce?q=80&w=1000&auto=format&fit=crop" 
              alt="Men" 
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-transparent to-transparent opacity-90" />
            
            <div className="absolute bottom-0 right-0 p-8 text-right w-full flex flex-col items-end justify-end h-full">
                <h3 className="text-3xl font-bold text-white uppercase tracking-wider mb-1">Men</h3>
                <p className="text-gray-200 text-sm mb-0">Modern Essentials</p>
            </div>
         </div>

         {/* Kids: Bottom Right Left (1 col wide, 1 row tall) - Square */}
         <div 
            onClick={() => onSelectCategory('KIDS')}
            className="relative group overflow-hidden rounded-3xl cursor-pointer md:col-span-1 md:row-span-1 min-h-[250px] md:min-h-0"
         >
            <img 
              src="https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?q=80&w=1000&auto=format&fit=crop" 
              alt="Kids" 
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <div className="bg-white/90 backdrop-blur px-6 py-2 rounded-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
                    <h3 className="text-lg font-black text-black uppercase tracking-wider">Kids</h3>
                </div>
            </div>
         </div>

         {/* Sports: Bottom Right Right (1 col wide, 1 row tall) - Square */}
         <div 
            onClick={() => onSelectCategory('SPORTS')}
            className="relative group overflow-hidden rounded-3xl cursor-pointer md:col-span-1 md:row-span-1 min-h-[250px] md:min-h-0"
         >
            <img 
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop" 
              alt="Sports" 
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <div className="bg-white/90 backdrop-blur px-6 py-2 rounded-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
                    <h3 className="text-lg font-black text-black uppercase tracking-wider">Sports</h3>
                </div>
            </div>
         </div>

      </div>
      
      {/* Mobile View All Button */}
      <button 
        onClick={() => onSelectCategory('ALL')}
        className="w-full mt-6 md:hidden bg-black text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2"
      >
        VIEW ALL CATEGORIES <ArrowRight size={18} />
      </button>
    </section>
  );
};