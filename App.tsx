import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ShoppingBag, Menu, X, User, Heart, Search, ArrowRight, Star, ShieldCheck, Truck, Instagram, Facebook, Twitter, LogOut, ChevronRight, Plus, Trash2, Edit2, Grid, List, LayoutDashboard, Settings, Upload, Image as ImageIcon, Share2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

// Imports
import { Product, CartItem, Order, Category, Review } from './types';
import { INITIAL_PRODUCTS, MOCK_ORDERS, MOCK_REVIEWS } from './constants';
import { Button, SectionTitle } from './components/UIComponents';
import { Chatbot } from './components/Chatbot';

// --- Context ---
interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  reviews: Review[];
  isAdminLoggedIn: boolean;
  wishlist: string[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;
  addProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  updateProduct: (product: Product) => void;
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
  getAverageRating: (productId: string) => { average: number; count: number };
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};

const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
  };

  const loginAdmin = (password: string) => {
    if (password === 'admin123') { // Demo password
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => setIsAdminLoggedIn(false);

  const addProduct = (product: Product) => setProducts(prev => [...prev, product]);
  
  const deleteProduct = (id: string) => setProducts(prev => prev.filter(p => p.id !== id));
  
  const updateProduct = (product: Product) => {
    setProducts(prev => prev.map(p => p.id === product.id ? product : p));
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...reviewData,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [newReview, ...prev]);
  };

  const getAverageRating = (productId: string) => {
    const productReviews = reviews.filter(r => r.productId === productId);
    if (productReviews.length === 0) return { average: 0, count: 0 };
    const sum = productReviews.reduce((acc, curr) => acc + curr.rating, 0);
    return { average: sum / productReviews.length, count: productReviews.length };
  };

  return (
    <StoreContext.Provider value={{ 
      products, cart, orders, reviews, isAdminLoggedIn, wishlist, 
      addToCart, removeFromCart, toggleWishlist, 
      loginAdmin, logoutAdmin, addProduct, deleteProduct, updateProduct,
      addReview, getAverageRating
    }}>
      {children}
    </StoreContext.Provider>
  );
};

// --- Helper Components ---

const StarRating: React.FC<{ rating: number; size?: number; interactive?: boolean; onRate?: (r: number) => void }> = ({ 
  rating, 
  size = 16, 
  interactive = false, 
  onRate 
}) => {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex items-center space-x-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={`transition-colors ${interactive ? 'cursor-pointer' : ''} ${
            star <= (interactive && hoverRating > 0 ? hoverRating : rating)
              ? 'fill-gold-400 text-gold-400' 
              : 'fill-gray-100 text-gray-200'
          }`}
          onMouseEnter={() => interactive && setHoverRating(star)}
          onMouseLeave={() => interactive && setHoverRating(0)}
          onClick={() => interactive && onRate && onRate(star)}
        />
      ))}
    </div>
  );
};

// --- Navbar ---
const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cart, isAdminLoggedIn } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';
  // If not home, always show solid background, else depend on scroll
  const navClass = !isHome || scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6';
  const textClass = !isHome || scrolled ? 'text-luxury-charcoal' : 'text-white';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navClass}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className={`font-display font-bold text-2xl tracking-[0.2em] relative group ${textClass}`}>
          LUMIÈRE
          <span className="absolute -bottom-2 left-1/2 w-0 h-0.5 bg-gold-400 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
        </Link>

        {/* Desktop Links */}
        <div className={`hidden md:flex items-center space-x-8 font-sans text-sm tracking-widest uppercase ${textClass}`}>
          <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
          <Link to="/collections" className="hover:text-gold-400 transition-colors">Collections</Link>
          <Link to="/about" className="hover:text-gold-400 transition-colors">Our Story</Link>
          {isAdminLoggedIn && (
            <Link to="/admin" className="text-gold-600 font-bold">Admin Panel</Link>
          )}
        </div>

        {/* Icons */}
        <div className={`flex items-center space-x-6 ${textClass}`}>
           <button onClick={() => navigate('/admin')} className="hover:text-gold-400 transition-colors">
              <User className="w-5 h-5" />
           </button>
           <button className="hover:text-gold-400 transition-colors hidden md:block">
              <Heart className="w-5 h-5" />
           </button>
           <div className="relative group cursor-pointer" onClick={() => {/* Open Cart Logic */}}>
              <ShoppingBag className="w-5 h-5 hover:text-gold-400 transition-colors" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-400 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
           </div>
           <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
             {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
           </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4 font-sans uppercase tracking-wider text-sm text-luxury-charcoal">
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/collections" onClick={() => setMobileMenuOpen(false)}>Collections</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)}>Our Story</Link>
              <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="text-gold-600">Admin</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Footer ---
const Footer = () => (
  <footer className="bg-luxury-charcoal text-white py-16">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <h3 className="font-display text-2xl tracking-[0.2em] mb-6">LUMIÈRE</h3>
          <p className="font-sans text-gray-400 text-sm leading-relaxed mb-6">
            Crafting eternity through exquisite design and unparalleled craftsmanship. 
            Each piece tells a story of luxury, tailored for the modern royalty.
          </p>
          <div className="flex space-x-4 text-gold-400">
            <Instagram className="w-5 h-5 cursor-pointer hover:text-white" />
            <Facebook className="w-5 h-5 cursor-pointer hover:text-white" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-white" />
          </div>
        </div>
        <div>
          <h4 className="font-serif text-lg mb-6 text-gold-200">Collections</h4>
          <ul className="space-y-3 font-sans text-sm text-gray-400">
            <li className="hover:text-gold-400 cursor-pointer">Bridal Eternity</li>
            <li className="hover:text-gold-400 cursor-pointer">Royal Gemstones</li>
            <li className="hover:text-gold-400 cursor-pointer">Modern Minimalist</li>
            <li className="hover:text-gold-400 cursor-pointer">High Jewelry</li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg mb-6 text-gold-200">Customer Care</h4>
          <ul className="space-y-3 font-sans text-sm text-gray-400">
            <li className="hover:text-gold-400 cursor-pointer">Book Appointment</li>
            <li className="hover:text-gold-400 cursor-pointer">Shipping & Returns</li>
            <li className="hover:text-gold-400 cursor-pointer">Size Guide</li>
            <li className="hover:text-gold-400 cursor-pointer">Care Instructions</li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg mb-6 text-gold-200">Newsletter</h4>
          <p className="font-sans text-gray-400 text-sm mb-4">Be the first to know about exclusive events and new collections.</p>
          <div className="flex border-b border-gray-600 pb-2">
            <input type="email" placeholder="Your Email Address" className="bg-transparent border-none outline-none text-white w-full placeholder-gray-500 font-sans text-sm" />
            <button className="text-gold-400 uppercase text-xs tracking-widest hover:text-white">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-16 pt-8 text-center font-sans text-xs text-gray-500 uppercase tracking-widest">
        © {new Date().getFullYear()} Lumière Jewelry. All Rights Reserved.
      </div>
    </div>
  </footer>
);

// --- Pages ---

// 1. Home Page
const HomePage: React.FC = () => {
  const { products } = useStore();
  const featuredProducts = products.filter(p => p.featured).slice(0, 3);
  const navigate = useNavigate();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-black text-white">
        {/* Background Overlay with Parallax feel */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-40 scale-105 animate-float" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80" />

        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-sans text-gold-400 uppercase tracking-[0.3em] mb-4 text-sm md:text-base"
          >
            Est. 1924
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="font-display text-5xl md:text-8xl lg:text-9xl mb-6 tracking-wide leading-tight"
          >
            CRAFTED FOR <br/> <span className="italic font-serif text-gold-200">ETERNITY</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-serif text-gray-300 text-lg md:text-2xl italic mb-10 max-w-2xl"
          >
            "Luxury that speaks without words. Experience the pinnacle of jewelry design."
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6"
          >
            <Button onClick={() => navigate('/collections')} size="lg">Explore Collection</Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black">Book Private Viewing</Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-luxury-ivory">
        <div className="container mx-auto px-6">
          <SectionTitle title="The Collections" subtitle="Curated for the discerning" centered />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Rings', img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800' },
              { title: 'Necklaces', img: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=800' },
              { title: 'Bridal', img: 'https://images.unsplash.com/photo-1598560917505-59c3d4f0d3e1?auto=format&fit=crop&q=80&w=800' }
            ].map((cat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-[400px] overflow-hidden cursor-pointer"
                onClick={() => navigate('/collections')}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
                <img src={cat.img} alt={cat.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute bottom-8 left-8 z-20 text-white">
                  <h3 className="font-display text-2xl tracking-wider mb-2">{cat.title}</h3>
                  <span className="text-xs uppercase tracking-widest flex items-center group-hover:text-gold-400 transition-colors">
                    View <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionTitle title="Featured Masterpieces" subtitle="Exquisite arrivals" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-16 text-center">
             <Button variant="text" size="lg" onClick={() => navigate('/collections')}>View All Creations</Button>
          </div>
        </div>
      </section>

      {/* Trust/About Short */}
      <section className="py-24 bg-luxury-charcoal text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold-600/10 skew-x-12" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
               <SectionTitle title="Heritage & Craftsmanship" light />
               <p className="font-sans text-gray-400 leading-loose mb-8 text-lg">
                 At Lumière, we believe that true luxury lies in the details. Our master artisans combine centuries-old techniques with modern innovation to create jewelry that is not just worn, but cherished for generations. Every diamond is hand-selected, every curve meticulously shaped.
               </p>
               <div className="grid grid-cols-3 gap-8 mb-8">
                  <div className="text-center">
                    <ShieldCheck className="w-8 h-8 text-gold-400 mx-auto mb-3" />
                    <p className="text-xs uppercase tracking-widest text-gray-300">Certified Purity</p>
                  </div>
                  <div className="text-center">
                    <Star className="w-8 h-8 text-gold-400 mx-auto mb-3" />
                    <p className="text-xs uppercase tracking-widest text-gray-300">Lifetime Warranty</p>
                  </div>
                  <div className="text-center">
                    <Truck className="w-8 h-8 text-gold-400 mx-auto mb-3" />
                    <p className="text-xs uppercase tracking-widest text-gray-300">Secure Delivery</p>
                  </div>
               </div>
               <Button variant="outline" className="border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-white">Read Our Story</Button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 border-2 border-gold-400/30 transform translate-x-4 translate-y-4" />
              <img src="https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&q=80&w=1000" alt="Craftsman" className="relative z-10 w-full h-auto grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// 2. Collection Page
const CollectionPage: React.FC = () => {
  const { products } = useStore();
  const [filter, setFilter] = useState('All');
  
  const filteredProducts = filter === 'All' ? products : products.filter(p => p.category === filter);

  return (
    <div className="pt-24 min-h-screen bg-stone-50">
      <div className="bg-white py-12 mb-12 border-b border-gray-100">
        <div className="container mx-auto px-6 text-center">
           <h1 className="font-display text-4xl md:text-5xl text-luxury-charcoal mb-4">The Collection</h1>
           <div className="flex flex-wrap justify-center gap-6 font-sans text-xs uppercase tracking-widest text-gray-500">
             {['All', ...Object.values(Category)].map(cat => (
               <button 
                key={cat} 
                onClick={() => setFilter(cat)}
                className={`pb-2 border-b-2 transition-colors ${filter === cat ? 'border-gold-400 text-gold-600' : 'border-transparent hover:text-gold-400'}`}
               >
                 {cat}
               </button>
             ))}
           </div>
        </div>
      </div>
      
      <div className="container mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-400 font-serif italic text-xl">
            No masterpieces found in this category.
          </div>
        )}
      </div>
    </div>
  );
};

// Component: Product Card
const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const navigate = useNavigate();
  const { getAverageRating } = useStore();
  const { average, count } = getAverageRating(product.id);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4 }}
      className="bg-white group cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="relative aspect-[4/5] overflow-hidden mb-4 bg-gray-100">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1000' }} 
        />
        {/* Hover Action */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
           <Button variant="primary" className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">View Details</Button>
        </div>
      </div>
      <div className="text-center px-4">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">{product.category}</p>
        <h3 className="font-serif text-xl text-luxury-charcoal mb-2 group-hover:text-gold-600 transition-colors">{product.name}</h3>
        <div className="flex justify-center items-center space-x-2 mb-2">
            <StarRating rating={average} size={12} />
            <span className="text-xs text-gray-400">({count})</span>
        </div>
        <p className="font-sans font-bold text-gray-900">${product.price.toLocaleString()}</p>
      </div>
    </motion.div>
  );
};

// Component: Reviews Section
const ReviewsSection: React.FC<{ productId: string }> = ({ productId }) => {
  const { reviews, addReview } = useStore();
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(0);

  const productReviews = reviews.filter(r => r.productId === productId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && comment && rating) {
      addReview({ productId, userName: name, comment, rating });
      setName('');
      setComment('');
      setRating(0);
    }
  };

  return (
    <div className="bg-stone-50 py-16 mt-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="font-display text-3xl text-luxury-charcoal mb-10 text-center">Customer Reviews</h2>
        
        {/* Add Review Form */}
        <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-gold-400 mb-16">
           <h3 className="font-serif text-2xl mb-6 text-luxury-charcoal">Write a Review</h3>
           <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                 <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Rating</label>
                 <StarRating rating={rating} size={24} interactive onRate={setRating} />
              </div>
              <div>
                 <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Your Name</label>
                 <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded focus:border-gold-400 outline-none font-sans"
                    placeholder="Enter your name"
                    required
                 />
              </div>
              <div>
                 <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Review</label>
                 <textarea 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded focus:border-gold-400 outline-none font-sans h-32"
                    placeholder="Share your experience..."
                    required
                 />
              </div>
              <Button type="submit" disabled={!rating || !name || !comment}>Submit Review</Button>
           </form>
        </div>

        {/* Reviews List */}
        <div className="space-y-8">
          {productReviews.length > 0 ? (
            productReviews.map(review => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-100"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-serif text-lg text-luxury-charcoal">{review.userName}</h4>
                    <span className="text-xs text-gray-400">{review.date}</span>
                  </div>
                  <StarRating rating={review.rating} size={14} />
                </div>
                <p className="font-sans text-gray-600 text-sm leading-relaxed">{review.comment}</p>
              </motion.div>
            ))
          ) : (
             <p className="text-center text-gray-500 italic">No reviews yet. Be the first to share your thoughts.</p>
          )}
        </div>
      </div>
    </div>
  );
};

// 3. Product Details Page
const ProductDetailsPage: React.FC = () => {
  const { id } = useParams(); // In a real app, use this
  const { products, addToCart, getAverageRating } = useStore();
  // Mock logic to get product (simulated)
  const product = products.find(p => p.id === id) || products[0]; 
  const [activeImg, setActiveImg] = useState(0);
  const [showShareTooltip, setShowShareTooltip] = useState(false);

  const { average, count } = product ? getAverageRating(product.id) : { average: 0, count: 0 };

  const handleShare = async () => {
    const shareData = {
      title: product?.name || 'Lumière Jewelry',
      text: `Check out this masterpiece from Lumière: ${product?.name}`,
      url: window.location.href
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share canceled');
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setShowShareTooltip(true);
        setTimeout(() => setShowShareTooltip(false), 2000);
      } catch (err) {
        console.error('Failed to copy');
      }
    }
  };

  if (!product) return <div>Product not found</div>;

  return (
    <div className="pt-32 pb-20 min-h-screen bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-50 overflow-hidden relative group">
              <img 
                src={product.images[activeImg]} 
                alt={product.name} 
                className="w-full h-full object-cover" 
                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1000' }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 pointer-events-none transition-colors" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`aspect-square cursor-pointer border-2 ${activeImg === idx ? 'border-gold-400' : 'border-transparent'}`}
                  onClick={() => setActiveImg(idx)}
                >
                  <img 
                    src={img} 
                    alt="thumbnail" 
                    className="w-full h-full object-cover" 
                    onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1000' }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <div className="mb-2 flex items-center space-x-2 text-gold-500 text-xs font-bold tracking-widest uppercase">
               <span>Lumière Exclusive</span>
               <div className="h-px w-8 bg-gold-400"></div>
            </div>
            <h1 className="font-display text-4xl md:text-5xl text-luxury-charcoal mb-4">{product.name}</h1>
            
            <div className="flex items-center space-x-4 mb-6">
               <StarRating rating={average} size={20} />
               <span className="text-sm text-gray-500 underline underline-offset-4 decoration-gold-400/50">{count} Reviews</span>
            </div>

            <p className="text-3xl font-sans text-gray-900 mb-8">${product.price.toLocaleString()}</p>
            
            <p className="font-sans text-gray-600 leading-relaxed mb-8 border-l-2 border-gold-200 pl-6 italic">
              {product.description}
            </p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-6 mb-10 bg-stone-50 p-6 rounded-lg border border-stone-100">
               <div>
                 <span className="block text-xs uppercase text-gray-400 tracking-wider mb-1">Metal</span>
                 <span className="font-serif text-lg text-luxury-charcoal">{product.specs.metal}</span>
               </div>
               <div>
                 <span className="block text-xs uppercase text-gray-400 tracking-wider mb-1">Purity</span>
                 <span className="font-serif text-lg text-luxury-charcoal">{product.specs.purity}</span>
               </div>
               <div>
                 <span className="block text-xs uppercase text-gray-400 tracking-wider mb-1">Weight</span>
                 <span className="font-serif text-lg text-luxury-charcoal">{product.specs.weight}</span>
               </div>
               {product.specs.stones && (
               <div>
                 <span className="block text-xs uppercase text-gray-400 tracking-wider mb-1">Stones</span>
                 <span className="font-serif text-lg text-luxury-charcoal">{product.specs.stones}</span>
               </div>
               )}
            </div>

            <div className="flex space-x-4">
              <Button onClick={() => addToCart(product)} className="flex-1" size="lg">Add to Cart</Button>
              <button className="p-4 border border-gray-300 rounded-sm hover:border-gold-400 hover:text-gold-400 transition-colors">
                <Heart className="w-6 h-6" />
              </button>
              
              {/* Share Button */}
              <div className="relative">
                  <button 
                    onClick={handleShare}
                    className="p-4 border border-gray-300 rounded-sm hover:border-gold-400 hover:text-gold-400 transition-colors h-full flex items-center justify-center"
                    aria-label="Share Product"
                  >
                    <Share2 className="w-6 h-6" />
                  </button>
                  <AnimatePresence>
                    {showShareTooltip && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 bg-luxury-charcoal text-white text-xs px-3 py-1.5 rounded shadow-xl whitespace-nowrap z-10"
                      >
                        Link Copied!
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-luxury-charcoal rotate-45"></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <ReviewsSection productId={product.id} />
    </div>
  );
};

// 4. Admin Panel
const AdminPanel: React.FC = () => {
  const { isAdminLoggedIn, loginAdmin, products, orders, logoutAdmin, deleteProduct, addProduct, updateProduct } = useStore();
  const [password, setPassword] = useState('');
  const [view, setView] = useState<'dashboard' | 'products' | 'orders'>('dashboard');
  
  // States for adding/editing product
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '', price: 0, category: Category.RINGS, description: '', images: [''], specs: { metal: '', purity: '', weight: '' }
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginAdmin(password)) alert('Invalid Password');
  };

  const openAddModal = () => {
      setEditingId(null);
      setNewProduct({
        name: '', price: 0, category: Category.RINGS, description: '', images: [''], specs: { metal: '', purity: '', weight: '' }
      });
      setIsAddModalOpen(true);
  };

  const openEditModal = (product: Product) => {
      setEditingId(product.id);
      setNewProduct({ ...product });
      setIsAddModalOpen(true);
  };

  const handleSaveProduct = () => {
     if(newProduct.name && newProduct.price) {
        if (editingId) {
            updateProduct({
                ...newProduct,
                id: editingId
            } as Product);
        } else {
            addProduct({
                ...newProduct,
                id: Date.now().toString(),
                // Ensure we use the entered image or a default fallback if empty
                images: (newProduct.images && newProduct.images[0]) ? newProduct.images : ['https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=1000'],
            } as Product);
        }
        setIsAddModalOpen(false);
        // Reset form
        setNewProduct({ name: '', price: 0, category: Category.RINGS, description: '', images: [''], specs: { metal: '', purity: '', weight: '' } });
        setEditingId(null);
     }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
         setNewProduct({...newProduct, images: [reader.result as string]});
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isAdminLoggedIn) {
    return (
      <div className="h-screen flex items-center justify-center bg-luxury-charcoal">
        <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md text-center">
           <h2 className="font-display text-3xl mb-2">Admin Portal</h2>
           <p className="text-gray-500 mb-8 font-sans">Secure Access Only</p>
           <form onSubmit={handleLogin} className="space-y-4">
             <input 
               type="password" 
               placeholder="Enter Access Key" 
               className="w-full p-4 border border-gray-300 rounded-lg focus:border-gold-400 outline-none font-sans"
               value={password}
               onChange={e => setPassword(e.target.value)}
             />
             <Button className="w-full">Authenticate</Button>
           </form>
           <p className="mt-4 text-xs text-gray-400">Demo Key: admin123</p>
        </div>
      </div>
    );
  }

  // Dashboard Stats
  const totalRevenue = orders.reduce((acc, curr) => acc + curr.total, 0);
  const chartData = [
    { name: 'Mon', sales: 4000 }, { name: 'Tue', sales: 3000 }, { name: 'Wed', sales: 2000 },
    { name: 'Thu', sales: 2780 }, { name: 'Fri', sales: 1890 }, { name: 'Sat', sales: 2390 }, { name: 'Sun', sales: 3490 },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans">
      {/* Sidebar */}
      <div className="w-64 bg-luxury-charcoal text-white fixed h-full hidden md:flex flex-col">
        <div className="p-8 font-display text-2xl text-gold-400 tracking-wider border-b border-gray-800">LUMIÈRE</div>
        <nav className="flex-1 p-4 space-y-2">
          <button onClick={() => setView('dashboard')} className={`w-full flex items-center space-x-3 p-3 rounded transition-colors ${view === 'dashboard' ? 'bg-gold-600 text-white' : 'hover:bg-white/10 text-gray-400'}`}>
             <LayoutDashboard className="w-5 h-5" /> <span>Dashboard</span>
          </button>
          <button onClick={() => setView('products')} className={`w-full flex items-center space-x-3 p-3 rounded transition-colors ${view === 'products' ? 'bg-gold-600 text-white' : 'hover:bg-white/10 text-gray-400'}`}>
             <Grid className="w-5 h-5" /> <span>Products</span>
          </button>
          <button onClick={() => setView('orders')} className={`w-full flex items-center space-x-3 p-3 rounded transition-colors ${view === 'orders' ? 'bg-gold-600 text-white' : 'hover:bg-white/10 text-gray-400'}`}>
             <List className="w-5 h-5" /> <span>Orders</span>
          </button>
        </nav>
        <div className="p-4 border-t border-gray-800">
           <button onClick={logoutAdmin} className="flex items-center space-x-2 text-red-400 hover:text-red-300 w-full p-2">
             <LogOut className="w-5 h-5" /> <span>Sign Out</span>
           </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
           <h2 className="text-3xl font-bold text-gray-800 capitalize">{view}</h2>
           <div className="flex items-center space-x-4">
              <div className="bg-white p-2 rounded-full shadow-sm"><Settings className="w-5 h-5 text-gray-500" /></div>
              <div className="w-10 h-10 bg-gold-400 rounded-full flex items-center justify-center text-white font-bold">A</div>
           </div>
        </div>

        {/* Views */}
        {view === 'dashboard' && (
          <div className="space-y-8">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-gold-400">
                   <p className="text-gray-500 text-sm uppercase tracking-wide">Total Revenue</p>
                   <p className="text-3xl font-bold text-luxury-charcoal mt-2">${totalRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-400">
                   <p className="text-gray-500 text-sm uppercase tracking-wide">Total Orders</p>
                   <p className="text-3xl font-bold text-luxury-charcoal mt-2">{orders.length}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-400">
                   <p className="text-gray-500 text-sm uppercase tracking-wide">Products Active</p>
                   <p className="text-3xl font-bold text-luxury-charcoal mt-2">{products.length}</p>
                </div>
             </div>

             <div className="bg-white p-8 rounded-xl shadow-sm">
                <h3 className="text-lg font-bold mb-6">Sales Analytics</h3>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" stroke="#9ca3af" />
                      <YAxis stroke="#9ca3af" />
                      <Tooltip />
                      <Bar dataKey="sales" fill="#D4AF37" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
             </div>
          </div>
        )}

        {view === 'products' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
             <div className="p-6 border-b border-gray-100 flex justify-between items-center">
               <h3 className="font-bold text-gray-700">Inventory</h3>
               <Button size="sm" onClick={openAddModal}><Plus className="w-4 h-4 mr-2" /> Add New</Button>
             </div>
             <table className="w-full text-left">
               <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                 <tr>
                   <th className="p-4">Product</th>
                   <th className="p-4">Category</th>
                   <th className="p-4">Price</th>
                   <th className="p-4 text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {products.map(p => (
                   <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                     <td className="p-4 flex items-center space-x-3">
                       <img 
                          src={p.images[0]} 
                          alt={p.name} 
                          className="w-10 h-10 rounded object-cover" 
                          onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1000' }}
                       />
                       <span className="font-medium text-gray-800">{p.name}</span>
                     </td>
                     <td className="p-4 text-gray-500">{p.category}</td>
                     <td className="p-4 font-bold text-gray-800">${p.price}</td>
                     <td className="p-4 text-right">
                       <button className="text-blue-400 hover:text-blue-600 p-2" onClick={() => openEditModal(p)}>
                         <Edit2 className="w-4 h-4" />
                       </button>
                       <button className="text-red-400 hover:text-red-600 p-2" onClick={() => deleteProduct(p.id)}>
                         <Trash2 className="w-4 h-4" />
                       </button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        )}
        
        {view === 'orders' && (
             <div className="bg-white rounded-xl shadow-sm overflow-hidden p-8 text-center text-gray-500">
                 <p>Order management demonstration area.</p>
                 <div className="mt-4 text-left">
                    {orders.map(o => (
                        <div key={o.id} className="border-b py-4 flex justify-between">
                            <div>
                                <div className="font-bold text-luxury-charcoal">{o.id}</div>
                                <div className="text-sm">{o.customerName}</div>
                            </div>
                            <div className="text-right">
                                <div className="font-bold text-gold-600">${o.total}</div>
                                <div className="text-xs uppercase bg-green-100 text-green-800 px-2 py-1 rounded inline-block mt-1">{o.status}</div>
                            </div>
                        </div>
                    ))}
                 </div>
             </div>
        )}
      </div>

      {/* Add/Edit Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
           <div className="bg-white p-8 rounded-xl w-full max-w-lg">
              <h3 className="font-display text-xl mb-6">{editingId ? 'Edit Masterpiece' : 'Add New Masterpiece'}</h3>
              <div className="space-y-4">
                 <input className="w-full p-3 border rounded" placeholder="Product Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                 
                 {/* Image Upload Area */}
                 <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gold-400 transition-colors cursor-pointer relative bg-gray-50">
                    <input 
                        type="file" 
                        accept="image/*" 
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        onChange={handleImageUpload}
                    />
                    {newProduct.images?.[0] ? (
                        <div className="relative inline-block group">
                            <img src={newProduct.images[0]} alt="Preview" className="h-40 w-full object-contain rounded-lg mx-auto" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                                <p className="text-white text-sm font-medium">Click to change</p>
                            </div>
                            <button 
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation(); // Prevent opening file dialog
                                    setNewProduct({...newProduct, images: []});
                                }}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600 z-20"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center text-gray-400 py-4">
                            <Upload className="w-10 h-10 mb-3 text-gray-300" />
                            <span className="text-sm font-medium text-gray-500">Click to upload or drag image</span>
                            <span className="text-xs text-gray-400 mt-1">SVG, PNG, JPG or GIF</span>
                        </div>
                    )}
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <input className="w-full p-3 border rounded" type="number" placeholder="Price" value={newProduct.price || ''} onChange={e => setNewProduct({...newProduct, price: parseInt(e.target.value)})} />
                    <select className="w-full p-3 border rounded" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value as Category})}>
                       {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                 </div>
                 <textarea className="w-full p-3 border rounded" placeholder="Description" rows={3} value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} />
                 <div className="flex justify-end space-x-3 mt-6">
                    <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleSaveProduct}>{editingId ? 'Save Changes' : 'Create Product'}</Button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

// --- App Root ---
const App: React.FC = () => {
  return (
    <Router>
      <StoreProvider>
        <Routes>
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="*" element={
            <div className="font-sans text-luxury-charcoal antialiased selection:bg-gold-200 selection:text-black">
              <Navbar />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/collections" element={<CollectionPage />} />
                <Route path="/product/:id" element={<ProductDetailsPage />} />
                <Route path="/about" element={<div className="pt-32 text-center text-xl">About Page (Demo)</div>} />
              </Routes>
              <Footer />
              <Chatbot />
            </div>
          } />
        </Routes>
      </StoreProvider>
    </Router>
  );
};

export default App;