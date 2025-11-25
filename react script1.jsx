import React, { useState, useEffect, useRef } from 'react';
import { 
  Store, 
  Moon, 
  Sun, 
  PlusCircle, 
  MessageCircle, 
  Search, 
  User, 
  MapPin, 
  Clock, 
  Utensils, 
  X, 
  CheckCircle,
  ChefHat,
  Flame,
  Filter,
  Heart,
  Tag,
  Info,
  Users,
  ArrowLeft,
  Lock,
  LogOut,
  Mail,
  ChevronRight,
  Image as ImageIcon, // Renamed to avoid conflict with HTML Image
  Camera
} from 'lucide-react';

// --- CONSTANTS ---
const HOSTEL_BLOCKS = [
  ...Array.from({ length: 25 }, (_, i) => `KP-${i + 1}`),
  ...Array.from({ length: 25 }, (_, i) => `QC-${i + 1}`)
];

const NITEBITE_TAGS = ["Chips/Snacks", "Drinks", "Maggi/Noodles", "Chocolates", "Essentials"];

// --- MOCK DATA ---
const INITIAL_PRODUCTS = [
  {
    id: 1,
    title: "Engineering Mathematics - II",
    price: 350,
    originalPrice: 600,
    category: "books",
    seller: "Rahul K.",
    sellerPhone: "919876543210",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400",
    description: "Used for one semester. Few highlighter marks on module 3, otherwise mint condition. Helpful for mid-sems.",
    hostel: "KP-4",
    room: "302",
    mode: "store",
    negotiable: true,
    quantity: 1,
    interestedCount: 3
  },
  {
    id: 2,
    title: "Scientific Calculator fx-991ES",
    price: 500,
    originalPrice: 900,
    category: "electronics",
    seller: "Priya S.",
    sellerPhone: "919876543210",
    image: "https://images.unsplash.com/photo-1587145820266-a2651c463885?auto=format&fit=crop&q=80&w=400",
    description: "Good working condition, selling because I upgraded to the programmable version. Comes with cover.",
    hostel: "QC-12",
    room: "105",
    mode: "store",
    negotiable: false,
    quantity: 1,
    interestedCount: 12
  },
  {
    id: 3,
    title: "Extra Spicy Lays (Family Pack)",
    price: 50,
    originalPrice: 50,
    category: "packaged",
    seller: "NightOwl_99",
    sellerPhone: "919876543210",
    image: "https://images.unsplash.com/photo-1566478919030-415679e36d66?auto=format&fit=crop&q=80&w=400",
    description: "Unopened. Need cash urgent.",
    hostel: "KP-7",
    room: "404",
    mode: "nitebite",
    negotiable: false,
    quantity: 3,
    interestedCount: 1
  },
  {
    id: 4,
    title: "Red Bull Energy Drink",
    price: 120,
    originalPrice: 125,
    category: "packaged",
    seller: "GamerX",
    sellerPhone: "919876543210",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400",
    description: "Chilled and ready. Perfect for all nighters.",
    hostel: "QC-3",
    room: "202",
    mode: "nitebite",
    negotiable: false,
    quantity: 5,
    interestedCount: 0
  }
];

const INITIAL_CHEFS = [
  {
    id: 'c1',
    name: "Chef Arjun",
    room: "KP-5 - 304",
    status: "online",
    timeSlot: "10:00 PM - 2:00 AM",
    special: "Masala Maggi + Cheese",
    price: 40,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun"
  },
  {
    id: 'c2',
    name: "Sneha's Kitchen",
    room: "QC-11 - 112",
    status: "online",
    timeSlot: "8:00 PM - 11:30 PM",
    special: "Hot Chocolate & Toast",
    price: 60,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha"
  },
  {
    id: 'c3',
    name: "Late Night Ramen",
    room: "KP-22 - 201",
    status: "busy",
    timeSlot: "11:00 PM - 3:00 AM",
    special: "Spicy Korean Ramen",
    price: 120,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ramen"
  }
];

// --- COMPONENTS ---

// Login Screen Component
const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      onLogin({
        name: email.split('@')[0] || 'Student User',
        email: email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        hostel: 'KP-1',
        id: 'user_123'
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        
        {/* Header Area */}
        <div className="bg-slate-50 p-8 text-center border-b border-gray-100">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform -rotate-6">
            <Store className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">UniStore<span className="text-blue-600">2.0</span></h1>
          <p className="text-gray-500">Campus Marketplace & Night Canteen</p>
        </div>

        {/* Login Form */}
        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">University Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input 
                  type="email" 
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="student@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30"
            >
              {isLoading ? (
                <span className="animate-pulse">Verifying...</span>
              ) : (
                <>
                  Continue with Email <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or login with</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-medium text-gray-700">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-medium text-gray-700">
              <span className="text-xl">🍎</span> Apple
            </button>
          </div>
        </div>
        
        <div className="bg-gray-50 p-4 text-center text-xs text-gray-500">
          By continuing, you agree to UniStore's Terms & Privacy Policy.
        </div>
      </div>
    </div>
  );
};

// Navbar with Profile Dropdown
const Navbar = ({ activeTab, setActiveTab, toggleAddModal, toggleChefModal, user, onLogout }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${activeTab === 'nitebite' ? 'bg-slate-900 border-b border-slate-800 text-white' : 'bg-white border-b border-gray-200 text-gray-800'}`}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo Area */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('store')}>
          <div className={`p-2 rounded-lg ${activeTab === 'nitebite' ? 'bg-indigo-600' : 'bg-blue-600'}`}>
            <Store className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">
            UniStore<span className={`${activeTab === 'nitebite' ? 'text-indigo-400' : 'text-blue-600'}`}>2.0</span>
          </span>
        </div>

        {/* Center Toggle (Desktop) */}
        <div className="hidden md:flex bg-gray-100/10 p-1 rounded-full border border-gray-200/20">
          <button 
            onClick={() => setActiveTab('store')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'store' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Sun className="w-4 h-4" /> Day Store
          </button>
          <button 
            onClick={() => setActiveTab('nitebite')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'nitebite' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Moon className="w-4 h-4" /> NiteBite
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {activeTab === 'nitebite' && (
            <button 
              onClick={toggleChefModal} 
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-orange-600 hover:bg-orange-700 text-white transition-all"
            >
              <ChefHat className="w-4 h-4" />
              <span>Start Cooking</span>
            </button>
          )}

          <button onClick={toggleAddModal} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${activeTab === 'nitebite' ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}>
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">{activeTab === 'nitebite' ? 'Sell Snack' : 'Sell Item'}</span>
          </button>
          
          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className={`w-10 h-10 rounded-full flex items-center justify-center overflow-hidden border-2 transition-all ${activeTab === 'nitebite' ? 'border-indigo-500/50' : 'border-blue-100 hover:border-blue-300'}`}
            >
              <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-bold text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
                <button className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-left flex items-center gap-2">
                  <User className="w-4 h-4" /> My Listings
                </button>
                <button onClick={onLogout} className="w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left flex items-center gap-2">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

const ProductCard = ({ item, isNightMode, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`group relative rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer ${isNightMode ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-100 shadow-sm hover:shadow-md'}`}
    >
      {/* Image */}
      <div className="h-48 overflow-hidden relative">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-2 right-2">
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${isNightMode ? 'bg-black/70 text-indigo-400' : 'bg-white/90 text-blue-600'}`}>
            {item.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className={`font-semibold line-clamp-1 ${isNightMode ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3>
        </div>
        
        <div className="flex items-baseline gap-2 mb-3">
          <span className={`text-lg font-bold ${isNightMode ? 'text-indigo-400' : 'text-blue-600'}`}>₹{item.price}</span>
          {item.originalPrice && (
            <span className="text-xs text-gray-500 line-through">₹{item.originalPrice}</span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {item.hostel}
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {item.interestedCount} interested
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductDetailModal = ({ item, isOpen, onClose, onInterest }) => {
  const [interested, setInterested] = useState(false);

  if (!isOpen || !item) return null;

  const handleContact = () => {
    const text = `Hi! I'm interested in buying "${item.title}" listed on UniStore for ₹${item.price}. Is it still available?`;
    window.open(`https://wa.me/${item.sellerPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const toggleInterest = () => {
    setInterested(!interested);
    onInterest(item.id, !interested);
  };

  const isNightMode = item.mode === 'nitebite';

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
      <div className={`relative w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row ${isNightMode ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'}`} onClick={e => e.stopPropagation()}>
        
        <button 
          onClick={onClose} 
          className="fixed top-4 right-4 md:absolute md:top-4 md:right-4 z-50 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white transition-colors shadow-lg"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="md:w-1/2 h-64 md:h-auto relative">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-black/60 text-white text-xs font-bold rounded-full backdrop-blur-sm border border-white/10 flex items-center gap-1">
              <Tag className="w-3 h-3" /> {item.category}
            </span>
            
            {item.negotiable ? (
              <span className="px-3 py-1 bg-green-500/90 text-white text-xs font-bold rounded-full backdrop-blur-sm flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Negotiable
              </span>
            ) : (
              <span className="px-3 py-1 bg-red-500/90 text-white text-xs font-bold rounded-full backdrop-blur-sm flex items-center gap-1">
                <Lock className="w-3 h-3" /> Fixed Price
              </span>
            )}
          </div>
          
          <div className="md:hidden absolute top-4 left-4 z-40" onClick={onClose}>
            <div className="p-2 bg-black/40 rounded-full text-white backdrop-blur-sm">
               <ArrowLeft className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="md:w-1/2 p-6 md:p-8 flex flex-col">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2">{item.title}</h2>
            <div className="flex items-baseline gap-3">
              <span className={`text-3xl font-bold ${isNightMode ? 'text-indigo-400' : 'text-blue-600'}`}>₹{item.price}</span>
              {item.originalPrice && (
                <span className="text-sm text-gray-500 line-through">₹{item.originalPrice}</span>
              )}
            </div>
          </div>

          <div className={`grid grid-cols-2 gap-4 mb-6 p-4 rounded-xl ${isNightMode ? 'bg-slate-700/50' : 'bg-gray-50'}`}>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold mb-1">Quantity</p>
              <p className="font-medium">{item.quantity} Item{item.quantity > 1 ? 's' : ''}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold mb-1">Condition</p>
              <p className="font-medium">{item.category === 'books' ? 'Used' : 'Good'}</p>
            </div>
          </div>

          <div className="mb-6 flex-grow">
            <p className="text-xs text-gray-500 uppercase font-bold mb-2 flex items-center gap-1"><Info className="w-3 h-3" /> Description</p>
            <p className={`text-sm leading-relaxed ${isNightMode ? 'text-slate-300' : 'text-gray-600'}`}>
              {item.description}
            </p>
          </div>

          <div className={`flex items-center gap-3 mb-6 p-3 rounded-lg border ${isNightMode ? 'border-slate-600 bg-slate-700/30' : 'border-gray-100 bg-white'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${isNightMode ? 'bg-indigo-900 text-indigo-200' : 'bg-blue-100 text-blue-600'}`}>
              {item.seller.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold">{item.seller}</p>
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {item.hostel} - Room {item.room}
              </p>
            </div>
          </div>

          <div className="space-y-3 mt-auto">
            <button 
              onClick={toggleInterest}
              className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                interested 
                  ? 'bg-red-100 text-red-600 border border-red-200' 
                  : isNightMode ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <Heart className={`w-5 h-5 ${interested ? 'fill-current' : ''}`} />
              {interested ? "Interested!" : "I'm Interested"}
            </button>
            
            <div className="text-center text-xs text-gray-500 mb-2">
              <span className="font-bold text-blue-500">{item.interestedCount + (interested ? 1 : 0)} people</span> are interested. 
              {interested && " Seller has been notified."}
            </div>

            <button 
              onClick={handleContact}
              className={`w-full py-3.5 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 active:translate-y-0 ${
                isNightMode 
                  ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/25' 
                  : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/25'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              Chat to Buy
            </button>

            <button 
              onClick={onClose}
              className="md:hidden w-full py-3 text-gray-500 text-sm font-medium hover:text-gray-800"
            >
              Close View
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

const HotpotSection = ({ chefs }) => {
  const [selectedChef, setSelectedChef] = useState(null);

  const handleOrder = (chef) => {
    const text = `Hi Chef! I'd like to order the "${chef.special}" from Hotpot. Are you cooking right now?`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
        <h2 className="text-xl font-bold text-white">Hotpot <span className="text-sm font-normal text-slate-400">(Live cooks)</span></h2>
      </div>
      
      <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
        {chefs.map(chef => (
          <div 
            key={chef.id} 
            onClick={() => setSelectedChef(chef)}
            className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group"
          >
            <div className={`w-16 h-16 rounded-full p-[2px] ${chef.status === 'online' ? 'bg-gradient-to-tr from-orange-400 to-red-600' : 'bg-slate-700'}`}>
              <img src={chef.image} alt={chef.name} className="w-full h-full rounded-full bg-slate-900 border-2 border-slate-900 object-cover" />
            </div>
            <div className="text-center">
              <p className="text-xs font-medium text-white group-hover:text-orange-400 transition-colors">{chef.name}</p>
              <p className="text-[10px] text-slate-500">{chef.status === 'online' ? 'Cooking Now' : 'Offline'}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chef Modal */}
      {selectedChef && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedChef(null)}>
          <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-sm p-6 relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedChef(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-20 h-20 mx-auto rounded-full p-[2px] bg-gradient-to-tr from-orange-400 to-red-600 mb-3">
                <img src={selectedChef.image} alt={selectedChef.name} className="w-full h-full rounded-full bg-slate-900 border-2 border-slate-900" />
              </div>
              <h3 className="text-xl font-bold text-white">{selectedChef.name}</h3>
              <div className="flex flex-col items-center justify-center gap-1 mt-2">
                <p className="text-slate-400 text-sm flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {selectedChef.room}
                </p>
                <p className="text-indigo-400 text-xs font-medium flex items-center gap-1 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
                  <Clock className="w-3 h-3" /> {selectedChef.timeSlot}
                </p>
              </div>
            </div>

            <div className="bg-slate-700/50 rounded-xl p-4 mb-6 border border-slate-600">
              <p className="text-xs text-orange-400 uppercase font-bold mb-1">Today's Special</p>
              <div className="flex justify-between items-center">
                <p className="text-lg text-white font-medium">{selectedChef.special}</p>
                <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold">₹{selectedChef.price}</span>
              </div>
            </div>

            <button 
              onClick={() => handleOrder(selectedChef)}
              disabled={selectedChef.status !== 'online'}
              className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 ${selectedChef.status === 'online' ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
            >
              <Utensils className="w-5 h-5" />
              {selectedChef.status === 'online' ? 'Request Dish' : 'Chef is Busy/Offline'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const AddChefModal = ({ isOpen, onClose, onAdd, user }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '', // Pre-fill name
    hostel: HOSTEL_BLOCKS[0],
    room: '',
    special: '',
    price: '',
    startTime: '',
    endTime: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      id: Date.now(),
      name: formData.name,
      room: `${formData.hostel} - ${formData.room}`,
      status: "online",
      timeSlot: `${formData.startTime} - ${formData.endTime}`,
      special: formData.special,
      price: formData.price,
      image: user.avatar // Use logged in user avatar
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-md p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-2 mb-6">
          <ChefHat className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-white">Start Cooking</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Chef Name / Alias</label>
            <input required type="text" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg focus:border-orange-500 outline-none" placeholder="e.g. Chef Arjun" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Hostel</label>
              <select className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" value={formData.hostel} onChange={e => setFormData({...formData, hostel: e.target.value})}>
                {HOSTEL_BLOCKS.map(block => <option key={block} value={block}>{block}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Room</label>
              <input required type="text" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" placeholder="101" value={formData.room} onChange={e => setFormData({...formData, room: e.target.value})} />
            </div>
          </div>

          <div className="p-4 bg-slate-700/50 rounded-xl border border-slate-600">
            <p className="text-xs text-orange-400 uppercase font-bold mb-3">Your Menu</p>
            <div className="space-y-3">
               <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Special Dish Name</label>
                <input required type="text" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" placeholder="e.g. Cheese Maggi" value={formData.special} onChange={e => setFormData({...formData, special: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Price (₹)</label>
                <input required type="number" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" placeholder="50" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Start Time</label>
                <input required type="time" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} />
             </div>
             <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">End Time</label>
                <input required type="time" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} />
             </div>
          </div>

          <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg transition-colors mt-2">
            Open Kitchen
          </button>
        </form>
      </div>
    </div>
  );
};

const AddItemModal = ({ isOpen, onClose, onAdd, activeTab, user }) => {
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: activeTab === 'nitebite' ? 'packaged' : 'books',
    mode: activeTab,
    hostel: HOSTEL_BLOCKS[0],
    room: '',
    quantity: 1,
    description: '',
    negotiable: activeTab === 'store'
  });

  useEffect(() => {
    if(isOpen) {
      setFormData(prev => ({
        ...prev,
        mode: activeTab,
        category: activeTab === 'nitebite' ? 'packaged' : 'books',
        negotiable: activeTab === 'store'
      }));
      setImagePreview(null); // Reset image on open
    }
  }, [isOpen, activeTab]);

  if (!isOpen) return null;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      ...formData,
      id: Date.now(),
      seller: user.name || "Student",
      sellerPhone: "919876543210",
      image: imagePreview || "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=400", 
      originalPrice: null,
      interestedCount: 0
    });
    onClose();
  };

  const isNiteBite = activeTab === 'nitebite';

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className={`bg-white rounded-2xl w-full max-w-md p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto ${isNiteBite ? 'border-4 border-indigo-600' : ''}`}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {isNiteBite ? 'Sell Late Night Snack 🌙' : 'Sell an Item'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* NEW: Image Upload Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Image</label>
            <div className="flex items-center justify-center w-full">
              {!imagePreview ? (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 hover:border-blue-400 transition-all">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Camera className="w-8 h-8 mb-2 text-gray-400" />
                    <p className="text-xs text-gray-500">Click to upload photo</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                </label>
              ) : (
                <div className="relative w-full h-48 rounded-lg overflow-hidden group border border-gray-200">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={() => setImagePreview(null)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Title</label>
            <input 
              required
              type="text"
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder={isNiteBite ? "e.g. Spicy Lays, Coke" : "e.g. Data Structures Book"}
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
              <input 
                required
                type="number"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="50"
                value={formData.price}
                onChange={e => setFormData({...formData, price: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
              <input 
                required
                type="number"
                min="1"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.quantity}
                onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})}
              />
            </div>
          </div>

          {!isNiteBite && (
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200">
               <span className="text-sm font-medium text-gray-700">Price Negotiable?</span>
               <button
                 type="button"
                 onClick={() => setFormData({...formData, negotiable: !formData.negotiable})}
                 className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none ${formData.negotiable ? 'bg-blue-600' : 'bg-gray-300'}`}
               >
                 <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${formData.negotiable ? 'translate-x-6' : 'translate-x-1'}`} />
               </button>
            </div>
          )}

          {isNiteBite ? (
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <div className="flex flex-wrap gap-2">
                  {NITEBITE_TAGS.map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setFormData({...formData, category: tag})}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${formData.category === tag ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'}`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
             </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                >
                  <option value="books">Books</option>
                  <option value="electronics">Electronics</option>
                  <option value="clothing">Clothing</option>
                  <option value="misc">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Listing Type</label>
                 <div className="w-full p-2.5 border border-gray-300 bg-gray-100 text-gray-500 rounded-lg">
                    Standard Store
                 </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hostel Block</label>
              <select 
                required
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.hostel}
                onChange={e => setFormData({...formData, hostel: e.target.value})}
              >
                {HOSTEL_BLOCKS.map(block => (
                  <option key={block} value={block}>{block}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Room No.</label>
              <input 
                required
                type="text"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="101"
                value={formData.room}
                onChange={e => setFormData({...formData, room: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea 
              required
              rows="3"
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder={isNiteBite ? "Describe item (e.g. unopened, chilled)..." : "Describe condition, features, or reason for selling..."}
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="pt-2">
            <button type="submit" className={`w-full text-white font-bold py-3 rounded-lg transition-colors ${isNiteBite ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-blue-600 hover:bg-blue-700'}`}>
              {isNiteBite ? 'List Snack' : 'List Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- MAIN APP ---

const App = () => {
  // Auth State
  const [user, setUser] = useState(null); // null = not logged in

  const [activeTab, setActiveTab] = useState('store'); // 'store' or 'nitebite'
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isChefModalOpen, setIsChefModalOpen] = useState(false);
  
  const [items, setItems] = useState(INITIAL_PRODUCTS);
  const [chefs, setChefs] = useState(INITIAL_CHEFS);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHostel, setSelectedHostel] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter items based on Tab, Search, and Hostel
  const filteredItems = items.filter(item => {
    const matchesTab = activeTab === 'store' ? item.mode === 'store' : item.mode === 'nitebite';
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesHostel = selectedHostel === "" || item.hostel === selectedHostel;
    return matchesTab && matchesSearch && matchesHostel;
  });

  const handleAddItem = (newItem) => {
    setItems([newItem, ...items]);
  };

  const handleAddChef = (newChef) => {
    setChefs([newChef, ...chefs]);
  };

  const handleInterest = (itemId, isInterested) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          interestedCount: item.interestedCount + (isInterested ? 1 : -1)
        };
      }
      return item;
    }));
  };

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('store'); // Reset to default
  };

  // --- IF NOT LOGGED IN, SHOW LOGIN SCREEN ---
  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Dynamic Background
  const bgClass = activeTab === 'nitebite' ? 'bg-slate-900 min-h-screen' : 'bg-gray-50 min-h-screen';

  return (
    <div className={bgClass}>
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        toggleAddModal={() => setIsAddModalOpen(true)} 
        toggleChefModal={() => setIsChefModalOpen(true)}
        user={user}
        onLogout={handleLogout}
      />

      <main className="pt-24 pb-20 max-w-6xl mx-auto px-4">
        
        {/* Mobile View Toggle (Visible only on mobile) */}
        <div className="md:hidden flex mb-6 bg-gray-200/20 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('store')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all ${activeTab === 'store' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}
          >
            <Sun className="w-4 h-4" /> Day
          </button>
          <button 
            onClick={() => setActiveTab('nitebite')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all ${activeTab === 'nitebite' ? 'bg-slate-800 text-white shadow-sm' : 'text-gray-500'}`}
          >
            <Moon className="w-4 h-4" /> NiteBite
          </button>
        </div>

        {/* Header Section */}
        <div className="mb-8">
          <h1 className={`text-3xl font-bold mb-2 ${activeTab === 'nitebite' ? 'text-white' : 'text-gray-900'}`}>
            {activeTab === 'nitebite' ? 'Late Night Cravings 🌙' : 'Campus Marketplace'}
          </h1>
          <p className={`leading-relaxed ${activeTab === 'nitebite' ? 'text-slate-400' : 'text-gray-500'}`}>
            {activeTab === 'nitebite' 
              ? `Hi ${user.name.split(' ')[0]}! Order food from students in your hostel. Check cooks for availability.` 
              : 'Welcome to UniStore—buy, sell, swap, or just snoop—your hostel’s mini-marketplace where your clutter becomes someone else’s treasure.'
            }
          </p>
        </div>

        {/* NiteBite Promo Banner (Visible only in Day Store) */}
        {activeTab === 'store' && (
          <div 
            onClick={() => setActiveTab('nitebite')}
            className="mb-8 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl p-4 text-white shadow-lg cursor-pointer transform transition-all hover:scale-[1.01] flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <Moon className="w-5 h-5 text-white" />
              </div>
              <p className="font-medium text-sm md:text-base">
                Tired of irritating hostel group notifications? Try <span className="font-bold">NiteBite</span>, your secret food Santa 🎅
              </p>
            </div>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold group-hover:bg-white/30 transition-colors hidden sm:block">
              Switch Mode →
            </span>
          </div>
        )}

        {/* Hotpot Section (Only in NiteBite) */}
        {activeTab === 'nitebite' && (
          <HotpotSection chefs={chefs} />
        )}

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className={`absolute left-3 top-3 w-5 h-5 ${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-400'}`} />
            <input 
              type="text"
              placeholder={activeTab === 'nitebite' ? "Search for chips, maggi..." : "Search for books, calculators..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-3 rounded-xl border outline-none transition-colors ${
                activeTab === 'nitebite' 
                  ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500' 
                  : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'
              }`}
            />
          </div>

          {/* Hostel Filter */}
          <div className="relative min-w-[200px]">
            <Filter className={`absolute left-3 top-3 w-5 h-5 ${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-400'}`} />
            <select
              value={selectedHostel}
              onChange={(e) => setSelectedHostel(e.target.value)}
              className={`w-full pl-10 pr-8 py-3 rounded-xl border outline-none appearance-none cursor-pointer transition-colors ${
                activeTab === 'nitebite'
                  ? 'bg-slate-800 border-slate-700 text-white focus:border-indigo-500'
                  : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'
              }`}
            >
              <option value="">All Hostels</option>
              {HOSTEL_BLOCKS.map(block => (
                <option key={block} value={block}>{block}</option>
              ))}
            </select>
            {/* Custom arrow indicator since appearance-none hides it */}
            <div className={`absolute right-3 top-3.5 pointer-events-none ${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-400'}`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredItems.map(item => (
              <ProductCard 
                key={item.id} 
                item={item} 
                isNightMode={activeTab === 'nitebite'}
                onClick={() => setSelectedProduct(item)} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${activeTab === 'nitebite' ? 'bg-slate-800 text-slate-600' : 'bg-gray-100 text-gray-400'}`}>
              <Search className="w-8 h-8" />
            </div>
            <p className={`${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-500'}`}>No items found matching your search or filter.</p>
          </div>
        )}
      </main>

      {/* Modals */}
      <ProductDetailModal 
        item={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)}
        onInterest={handleInterest}
      />

      <AddItemModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={handleAddItem}
        activeTab={activeTab}
        user={user}
      />

      <AddChefModal 
        isOpen={isChefModalOpen} 
        onClose={() => setIsChefModalOpen(false)} 
        onAdd={handleAddChef} 
        user={user}
      />

      {/* Floating Action Button (Mobile - NiteBite has 2 buttons) */}
      <div className="md:hidden fixed bottom-6 right-6 flex flex-col gap-4 z-40">
        {activeTab === 'nitebite' && (
          <button 
            onClick={() => setIsChefModalOpen(true)}
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg bg-orange-600 text-white transition-transform hover:scale-105"
          >
            <ChefHat className="w-7 h-7" />
          </button>
        )}
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 ${
            activeTab === 'nitebite' ? 'bg-indigo-600 text-white' : 'bg-blue-600 text-white'
          }`}
        >
          <PlusCircle className="w-8 h-8" />
        </button>
      </div>

    </div>
  );
};

export default App;