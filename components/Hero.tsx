import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Category } from '../types';

interface HeroProps {
  onCategorySelect: (cat: Category) => void;
  onShopNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCategorySelect, onShopNow }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 }; // Reset loop
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-red-500 via-red-600 to-red-800 text-white px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white opacity-5 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-black opacity-10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Text Content */}
        <div className="max-w-xl text-center md:text-left space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-sm border border-white/20">
            <Sparkles size={16} className="text-yellow-300" />
            <span className="text-sm font-semibold tracking-wide uppercase">Valentine Day Special</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            <span className="text-white">50%</span>
            <span className="block text-3xl md:text-4xl font-light opacity-90 mt-2">OFF ON 200+ ITEMS</span>
          </h1>

          <div className="flex justify-center md:justify-start gap-4 font-mono text-xl">
            <div className="bg-black/30 backdrop-blur rounded p-2 min-w-[60px] text-center">
              <div className="font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
              <div className="text-xs opacity-70">HRS</div>
            </div>
            <div className="bg-black/30 backdrop-blur rounded p-2 min-w-[60px] text-center">
              <div className="font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
              <div className="text-xs opacity-70">MIN</div>
            </div>
            <div className="bg-black/30 backdrop-blur rounded p-2 min-w-[60px] text-center">
              <div className="font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
              <div className="text-xs opacity-70">SEC</div>
            </div>
          </div>

          <button 
            onClick={onShopNow}
            className="group bg-white text-red-600 hover:bg-neutral-100 px-8 py-4 rounded-full text-lg font-bold shadow-xl transition-all flex items-center gap-2 mx-auto md:mx-0"
          >
            SHOP NOW
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Categories Pills (Floating) */}
        <div className="flex flex-wrap md:flex-col gap-4 md:gap-6 justify-center">
          {(['MEN', 'WOMEN', 'KIDS'] as Category[]).map((cat) => (
            <button 
              key={cat}
              onClick={() => onCategorySelect(cat)}
              className="bg-white/10 hover:bg-white hover:text-red-600 border border-white/20 backdrop-blur-md px-8 py-4 rounded-xl text-xl font-bold transition-all transform hover:-translate-y-1 hover:shadow-lg w-40"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};