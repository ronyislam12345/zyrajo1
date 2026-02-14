import React from 'react';
import { Send } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  return (
    <section className="bg-gray-100 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-red-500 font-bold tracking-widest text-sm uppercase">Join the Club</span>
        <h2 className="text-4xl md:text-5xl font-black mt-3 mb-6 text-gray-900">GET 15% OFF YOUR ORDER</h2>
        <p className="text-gray-500 mb-8 max-w-lg mx-auto">
          Subscribe to our newsletter to receive early access to new arrivals, sales, and exclusive events.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 px-6 py-4 rounded-xl border-none outline-none focus:ring-2 focus:ring-black shadow-sm"
          />
          <button className="bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2">
            SUBSCRIBE <Send size={18} />
          </button>
        </form>
        <p className="text-xs text-gray-400 mt-4">By subscribing you agree to our Terms & Conditions.</p>
      </div>
    </section>
  );
};