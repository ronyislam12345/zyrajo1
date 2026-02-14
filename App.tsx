import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { CartSidebar } from './components/CartSidebar';
import { WishlistSidebar } from './components/WishlistSidebar';
import { CategorySection } from './components/CategorySection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { Product, CartItem, Category } from './types';
import { CheckCircle, Info } from 'lucide-react';

// Enhanced Mock Data with Real Images
const ALL_PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: "Classic Beige Trench Coat", 
    category: "WOMEN", 
    price: 129.99, 
    oldPrice: 180.00, 
    images: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1591047139334-a16f9f911e83?q=80&w=1000&auto=format&fit=crop"], 
    tag: "Best Seller",
    description: "A timeless double-breasted trench coat tailored from water-resistant cotton gabardine. Features distinct buttoned epaulettes, a storm shield, and a belted waist to define your silhouette.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["#D2B48C", "#000000", "#556B2F"],
    rating: 4.8,
    reviews: 124
  },
  { 
    id: 2, 
    name: "Urban Streetwear Hoodie", 
    category: "MEN", 
    price: 65.00, 
    images: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop"],
    tag: "New",
    description: "Premium heavyweight cotton fleece hoodie designed for maximum comfort and style. Features a relaxed drop-shoulder fit and kangaroo pocket.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#000000", "#808080", "#FFFFFF"],
    rating: 4.5,
    reviews: 89
  },
  { 
    id: 3, 
    name: "Floral Summer Midi Dress", 
    category: "WOMEN", 
    price: 59.99, 
    oldPrice: 89.99, 
    images: ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?q=80&w=1000&auto=format&fit=crop"], 
    tag: "Sale",
    description: "Lightweight and airy, this floral midi dress is perfect for sunny days. Crafted from sustainable viscose with a flattering v-neckline and puff sleeves.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["#FFB6C1", "#E6E6FA"],
    rating: 4.9,
    reviews: 210
  },
  { 
    id: 4, 
    name: "Pro-Tech Running Jacket", 
    category: "SPORTS", 
    price: 84.99, 
    images: ["https://images.unsplash.com/photo-1556906781-9a412961d28c?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=1000&auto=format&fit=crop"], 
    description: "Windproof and water-repellent running jacket with 360-degree reflectivity. Breathable vents ensure you stay cool during intense workouts.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#1E90FF", "#000000"],
    rating: 4.7,
    reviews: 56
  },
  { 
    id: 5, 
    name: "Kids Denim Overalls", 
    category: "KIDS", 
    price: 34.99, 
    images: ["https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1519238263496-63f636a47732?q=80&w=1000&auto=format&fit=crop"], 
    description: "Durable and adorable denim overalls for active kids. Adjustable straps and snap buttons make changing easy.",
    sizes: ["2T", "3T", "4T", "5T"],
    colors: ["#191970", "#87CEEB"],
    rating: 4.8,
    reviews: 45
  },
  { 
    id: 6, 
    name: "Linen Blend Blazer", 
    category: "MEN", 
    price: 149.99, 
    images: ["https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000&auto=format&fit=crop"],
    tag: "Trending",
    description: "A sharp, unstructured blazer made from a breathable linen blend. Perfect for smart-casual summer events.",
    sizes: ["38R", "40R", "42R", "44R"],
    colors: ["#F5F5DC", "#000080"],
    rating: 4.6,
    reviews: 32
  },
  { 
    id: 7, 
    name: "High-Waist Yoga Leggings", 
    category: "SPORTS", 
    price: 49.99, 
    oldPrice: 65.00, 
    images: ["https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop"], 
    tag: "Hot",
    description: "Buttery soft, moisture-wicking leggings with a high waistband that stays in place. Includes hidden pocket for keys.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["#4B0082", "#000000", "#800080"],
    rating: 4.9,
    reviews: 430
  },
  { 
    id: 8, 
    name: "Kids Cotton Graphic Tee", 
    category: "KIDS", 
    price: 19.99, 
    images: ["https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1621452773781-0f992ee03591?q=80&w=1000&auto=format&fit=crop"], 
    description: "Soft organic cotton tee featuring playful original artwork. Machine washable and resistant to fading.",
    sizes: ["4y", "6y", "8y", "10y"],
    colors: ["#FFFFFF", "#FFD700", "#90EE90"],
    rating: 4.7,
    reviews: 78
  },
];

interface NotificationState {
  message: string;
  type: 'success' | 'info';
}

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('ALL');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  
  // Modal States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notification, setNotification] = useState<NotificationState | null>(null);

  // Filter products
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'ALL') return ALL_PRODUCTS;
    return ALL_PRODUCTS.filter(p => p.category === selectedCategory || (selectedCategory === 'SPORTS' && p.category === 'SPORTS'));
  }, [selectedCategory]);

  // Derived Wishlist Items
  const wishlistItems = useMemo(() => {
    return ALL_PRODUCTS.filter(p => wishlistIds.includes(p.id));
  }, [wishlistIds]);

  const handleAddToCart = (product: Product, size: string = product.sizes[0], color: string = product.colors[0]) => {
    setCartItems(prev => {
      // Create a unique ID for cart items based on product + variants
      const existingIndex = prev.findIndex(item => 
        item.id === product.id && 
        item.selectedSize === size && 
        item.selectedColor === color
      );

      if (existingIndex > -1) {
        const newItems = [...prev];
        newItems[existingIndex].quantity += 1;
        return newItems;
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size, selectedColor: color }];
    });

    // Show Notification
    showNotification(`Added ${product.name} to bag`, 'success');
  };

  const handleRemoveFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds(prev => {
      const exists = prev.includes(product.id);
      if (exists) {
        showNotification(`Removed ${product.name} from wishlist`, 'info');
        return prev.filter(id => id !== product.id);
      } else {
        showNotification(`Added ${product.name} to wishlist`, 'success');
        return [...prev, product.id];
      }
    });
  };

  const showNotification = (message: string, type: 'success' | 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const scrollToShop = () => {
    const element = document.getElementById('shop-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Navbar 
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
        wishlistCount={wishlistIds.length}
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setIsWishlistOpen(true)}
      />

      <Hero 
        onCategorySelect={(cat) => {
          setSelectedCategory(cat);
          scrollToShop();
        }}
        onShopNow={scrollToShop}
      />

      {/* New Category Visual Section */}
      <CategorySection onSelectCategory={(cat) => {
        setSelectedCategory(cat);
        scrollToShop();
      }} />

      {/* Main Shop Section */}
      <main id="shop-section" className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-red-500 font-bold tracking-wider uppercase text-sm mb-2 block">Summer Collection 2026</span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900">
              {selectedCategory === 'ALL' ? 'TRENDING NOW' : `${selectedCategory}`}
            </h2>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto scrollbar-hide">
            {['ALL', 'MEN', 'WOMEN', 'KIDS', 'SPORTS'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as Category)}
                className={`px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat 
                  ? 'bg-black text-white shadow-lg scale-105' 
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-black hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <ProductGrid 
          products={filteredProducts} 
          onOpenProduct={openProductModal}
          wishlistItems={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
        />
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-24 bg-white rounded-3xl border border-gray-100">
            <p className="text-gray-400 text-xl mb-4">No products found in this category.</p>
            <button 
              onClick={() => setSelectedCategory('ALL')} 
              className="text-black border-b-2 border-black font-bold hover:text-red-600 hover:border-red-600 transition-colors"
            >
              View all products
            </button>
          </div>
        )}
      </main>

      <NewsletterSection />
      
      <Footer />

      {/* Popups & Overlays */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems} 
        onRemove={handleRemoveFromCart}
      />

      <WishlistSidebar 
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlistItems}
        onRemove={(id) => handleToggleWishlist({ id } as Product)}
        onMoveToCart={(product) => handleAddToCart(product)}
      />

      <ProductModal 
        isOpen={isModalOpen}
        product={selectedProduct}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={handleAddToCart}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-black text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
          {notification.type === 'success' ? (
            <CheckCircle size={20} className="text-green-400" />
          ) : (
            <Info size={20} className="text-blue-400" />
          )}
          <span className="font-medium">{notification.message}</span>
        </div>
      )}
    </div>
  );
};

export default App;