import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Heart, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onCartClick: () => void;
  onWishlistClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, wishlistCount, onCartClick, onWishlistClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['MEN', 'WOMEN', 'KIDS', 'SPORTS'];

  return (
    <>
      {/* Search Overlay Popup */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[80] bg-white animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="max-w-4xl mx-auto px-6 py-8">
            <div className="flex justify-end mb-8">
              <button 
                onClick={() => setIsSearchOpen(false)} 
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={32} className="text-gray-800" />
              </button>
            </div>
            <div className="relative">
              <input 
                type="text" 
                placeholder="What are you looking for?" 
                className="w-full text-3xl md:text-5xl font-bold border-b-2 border-gray-200 py-6 outline-none focus:border-black transition-colors bg-transparent placeholder-gray-300"
                autoFocus
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 bg-black text-white p-4 rounded-full hover:bg-neutral-800 transition-transform hover:scale-105">
                <ArrowRight size={24} />
              </button>
            </div>
            <div className="mt-12">
              <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-4">Popular Searches</h3>
              <div className="flex flex-wrap gap-3">
                {['Summer Dress', 'Denim Jacket', 'Running Shoes', 'Kids Hoodie', 'Accessories'].map(tag => (
                  <button key={tag} className="px-5 py-2 border border-gray-200 rounded-full hover:border-black hover:bg-black hover:text-white transition-all">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Header */}
      <header 
        className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
          isScrolled ? 'shadow-sm' : 'border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between py-4 md:py-0">
            
            {/* Top Row: Logo & Actions (Mobile) / Left & Right (Desktop) */}
            <div className="w-full md:w-auto flex justify-between items-center md:py-5">
              {/* Logo */}
              <a href="#" className="flex items-center gap-2 md:gap-3 group">
                 {/* Custom SVG Logo matching the requested design */}
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 md:w-10 md:h-10 transition-transform group-hover:scale-105">
                    <path d="M12 30V18C12 13.5817 15.5817 10 20 10H28" stroke="#FF5733" strokeWidth="6" strokeLinecap="round"/>
                    <path d="M28 10V22C28 26.4183 24.4183 30 20 30H12" stroke="#4ADE80" strokeWidth="6" strokeLinecap="round"/>
                </svg>
                <span className="text-2xl sm:text-3xl font-black tracking-tighter text-neutral-900 italic">
                    ZYRAJO
                </span>
              </a>

              {/* Mobile Actions */}
              <div className="flex md:hidden items-center gap-2">
                <button 
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <Search size={20} strokeWidth={1.5} />
                </button>
                <button 
                  className="p-2 text-gray-900 hover:bg-gray-100 rounded-full transition-colors relative" 
                  onClick={onWishlistClick}
                >
                    <Heart size={20} strokeWidth={1.5} />
                    {wishlistCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                        {wishlistCount}
                      </span>
                    )}
                </button>
                <button 
                  className="p-2 text-gray-900 hover:bg-gray-100 rounded-full transition-colors relative" 
                  onClick={onCartClick}
                >
                    <ShoppingBag size={20} strokeWidth={1.5} />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                        {cartCount}
                      </span>
                    )}
                </button>
              </div>
            </div>

            {/* Navigation Links - Center (Desktop) / Scrollable (Mobile) */}
            <nav className="w-full md:w-auto mt-4 md:mt-0 overflow-x-auto scrollbar-hide">
              <div className="flex items-center justify-start md:justify-center space-x-8 md:space-x-12 px-1 pb-2 md:pb-0 min-w-max">
                {navLinks.map((item) => (
                    <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`} 
                    className="text-[14px] md:text-[15px] font-bold tracking-wider text-[#1a1a2e] hover:text-black transition-colors uppercase whitespace-nowrap"
                    >
                    {item}
                    </a>
                ))}
              </div>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4 flex-shrink-0">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Search size={22} strokeWidth={1.5} />
              </button>

              <button 
                onClick={onWishlistClick}
                className="p-2 text-gray-900 hover:bg-gray-100 rounded-full transition-colors relative"
              >
                  <Heart size={22} strokeWidth={1.5} />
                  {wishlistCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                        {wishlistCount}
                      </span>
                    )}
              </button>
              
              <button 
                className="p-2 text-gray-900 hover:bg-gray-100 rounded-full transition-colors relative" 
                onClick={onCartClick}
              >
                  <ShoppingBag size={22} strokeWidth={1.5} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                      {cartCount}
                    </span>
                  )}
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};