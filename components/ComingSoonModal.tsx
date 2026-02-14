import React, { useState } from 'react';
import { X, Smartphone, Bell, Check } from 'lucide-react';

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
  platform: string;
}

export const ComingSoonModal: React.FC<ComingSoonModalProps> = ({ isOpen, onClose, platform }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // Simulate API call and close after delay
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
        onClose();
      }, 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/20 hover:bg-white/40 rounded-full transition-colors text-white"
        >
          <X size={20} />
        </button>

        {/* Header Section with Gradient */}
        <div className="bg-gradient-to-br from-neutral-900 via-black to-neutral-800 p-10 text-center relative overflow-hidden">
          {/* Decorative blurry circles */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-red-600/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl -ml-10 -mb-10"></div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-3xl mb-6 backdrop-blur-md border border-white/10 shadow-2xl transform rotate-3">
              <Smartphone size={40} className="text-white" />
            </div>
            
            <h2 className="text-3xl font-black text-white mb-2 tracking-tight">COMING SOON</h2>
            <p className="text-gray-400 font-medium">ZYRAJO Mobile App</p>
            <div className="mt-3 inline-block px-4 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-white tracking-widest uppercase">
              {platform}
            </div>
          </div>
        </div>

        {/* Body Section */}
        <div className="p-8 bg-white">
          {!isSubmitted ? (
            <>
              <div className="text-center mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-2">We are building something amazing!</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Our dedicated team is working hard to bring the ZYRAJO shopping experience to your pocket. Join the waitlist to get an exclusive <span className="text-black font-bold">15% OFF</span> coupon when we launch.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider ml-1">
                    Email Address
                  </label>
                  <div className="relative group">
                    <input 
                      type="email" 
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-4 rounded-xl outline-none focus:border-black focus:ring-2 focus:ring-black/5 transition-all pl-11 group-hover:bg-gray-100 focus:bg-white"
                    />
                    <Bell size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors" />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-black text-white font-bold py-4 rounded-xl hover:bg-neutral-800 hover:shadow-lg hover:-translate-y-0.5 transition-all active:scale-95 active:translate-y-0"
                >
                  Notify Me When Ready
                </button>
              </form>
              
              <p className="text-center text-[10px] text-gray-400 mt-6 flex items-center justify-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                Secure • No spam • Unsubscribe anytime
              </p>
            </>
          ) : (
            <div className="text-center py-10 animate-in fade-in slide-in-from-bottom-8 duration-500">
              <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Check size={40} strokeWidth={3} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">You're on the list!</h3>
              <p className="text-gray-500 text-sm mb-6">We've added <span className="font-semibold text-gray-900">{email}</span> to our priority notification list.</p>
              <button 
                onClick={onClose}
                className="text-sm font-bold text-black border-b-2 border-black hover:text-gray-600 hover:border-gray-600 transition-colors pb-0.5"
              >
                Close Window
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};