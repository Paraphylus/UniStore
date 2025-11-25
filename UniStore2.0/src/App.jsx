import React, { useState, useEffect } from 'react';
import { 
  Sun, Moon, PlusCircle, Search, MapPin, 
  X, ChevronRight, IndianRupee, Filter, 
  ArrowUpDown, ChefHat, ShoppingBag 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';

import { HOSTEL_BLOCKS, NITEBITE_TAGS, DAY_CATEGORIES } from './data/constants';

// Components
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import LoginScreen from './components/LoginScreen';
import HotpotSection from './components/HotpotSection';
import AddItemModal from './components/AddItemModal';
import AddChefModal from './components/AddChefModal';
import ProfileSettingsModal from './components/ProfileSettingsModal';
import LandingPage from './components/LandingPage';

// Firebase
import { auth, db } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { 
  fetchItems, addItemToDb, logoutUser, toggleInterestInDb, 
  deleteItemFromDb, updateUserProfile, fetchChefs, 
  addChefToDb, deleteChefFromDb, addOrderToDb, 
  fetchOrders, deleteOrderFromDb
} from "./utils/firebaseFunctions";

const App = () => {
  // --- VIEW STATE ---
  // Check localStorage to see if user has visited before
  const [viewState, setViewState] = useState(() => {
      return localStorage.getItem('hasVisitedUniStore') !== 'true' ? 'landing' : 'login';
  });

  // --- DATA STATE ---
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true); 
  const [activeTab, setActiveTab] = useState('store');
  const [items, setItems] = useState([]); 
  const [chefs, setChefs] = useState([]); 
  const [dataLoading, setDataLoading] = useState(false);

  // --- MODAL STATE ---
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isChefModalOpen, setIsChefModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  
  // --- ORDER STATE ---
  const [myOrders, setMyOrders] = useState([]); 
  const [receivedOrders, setReceivedOrders] = useState([]);
  
  // --- FILTER STATE ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHostel, setSelectedHostel] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // --- AUTH LISTENER ---
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
            // Fetch full user profile (specifically for phone number)
            const userRef = doc(db, "users", currentUser.uid);
            const userSnap = await getDoc(userRef);
            const userData = userSnap.exists() ? userSnap.data() : {};
            
            setUser({
              uid: currentUser.uid, 
              id: currentUser.uid,
              name: userData.name || currentUser.displayName || "Student",
              email: currentUser.email,
              avatar: userData.avatar || currentUser.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.email}`,
              phone: userData.phone || "", 
              hostel: userData.hostel || "KP-1" 
            });
            
            // If user is found, go straight to app
            setViewState('app');
        } catch (e) {
            // Fallback if DB read fails
            setUser({ 
                uid: currentUser.uid, id: currentUser.uid, 
                name: currentUser.displayName, email: currentUser.email, 
                avatar: currentUser.photoURL, phone: "" 
            });
            setViewState('app');
        }
      } else {
        setUser(null);
        // If logged out, respect the landing page history
        if (viewState === 'app') {
            setViewState(localStorage.getItem('hasVisitedUniStore') !== 'true' ? 'landing' : 'login');
        }
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // --- DATA FETCH ---
  useEffect(() => {
    if (!user) return; 
    const loadData = async () => {
      setDataLoading(true);
      try {
        const [dbItems, dbChefs, dbOrders] = await Promise.all([
            fetchItems(), 
            fetchChefs(), 
            fetchOrders(user.uid)
        ]);
        setItems(dbItems);
        setChefs(dbChefs);
        setMyOrders(dbOrders.bought || []);
        setReceivedOrders(dbOrders.sold || []);
      } catch (error) {
        console.error("Error loading data:", error);
        toast.error("Could not load data");
      } finally {
        setDataLoading(false);
      }
    };
    loadData();
  }, [user, activeTab]); 

  // --- NAVIGATION HANDLERS ---
  const handleGetStarted = () => {
      localStorage.setItem('hasVisitedUniStore', 'true');
      setViewState('login');
  };
  
  const handleBackToLanding = () => setViewState('landing');

  const handleLogout = async () => { 
    await logoutUser();
    setUser(null); 
    setActiveTab('store'); 
    setIsProfileModalOpen(false); 
    setViewState('landing'); 
    toast.success("Logged out successfully");
  };

  // --- ITEM HANDLERS ---
  const handleAddItem = async (newItemData) => {
    const tempId = Date.now();
    // Optimistic Update
    setItems([{ ...newItemData, id: tempId }, ...items]);
    toast.success("Item listed successfully!");

    try {
      const addedItem = await addItemToDb(newItemData);
      // Replace temp item with real DB item
      setItems(prev => prev.map(i => i.id === tempId ? addedItem : i));
    } catch (e) {
      toast.error("Failed to save to server");
      setItems(prev => prev.filter(i => i.id !== tempId));
    }
  };

  const handleDeleteItem = async (itemId) => {
    if(!window.confirm("Remove this item?")) return;
    setItems(prev => prev.filter(item => item.id !== itemId));
    toast.success("Item deleted");
    await deleteItemFromDb(itemId);
  };

  const handleInterest = async (itemId) => {
    setItems(prev => prev.map(i => {
      if (i.id === itemId) {
        const cur = i.interestedUserIds || [];
        const isInt = cur.includes(user.id);
        if(!isInt) toast("Seller notified!", { icon: '❤️' });
        return {...i, interestedUserIds: isInt ? cur.filter(x=>x!==user.id) : [...cur, user.id]};
      }
      return i;
    }));
    await toggleInterestInDb(itemId, user.id, user.name);
  };

  const handleUpdateProfile = async (updatedUser) => {
    setUser(prev => ({ ...prev, ...updatedUser }));
    await updateUserProfile(user.uid, { name: updatedUser.name, avatar: updatedUser.avatar, phone: updatedUser.phone });
  };

  // --- CHEF HANDLERS ---
  const handleAddChef = async (newChefData) => {
      const newChef = { 
          name: newChefData.rawName, 
          room: newChefData.rawRoom, 
          status: "online", 
          timeSlot: newChefData.rawTime, 
          menu: [{ id: Date.now(), name: newChefData.dishName, price: newChefData.dishPrice }], 
          image: newChefData.userAvatar, 
          sellerId: user.id, 
          sellerPhone: user.phone 
      };
      const tempId = Date.now().toString();
      setChefs(prev => [...prev, { ...newChef, id: tempId }]);
      toast.success("Kitchen is Open! 🔥");
      try {
          const addedChef = await addChefToDb(newChef);
          setChefs(prev => prev.map(c => c.id === tempId ? addedChef : c));
      } catch (e) {
          toast.error("Failed to open kitchen");
          setChefs(prev => prev.filter(c => c.id !== tempId));
      }
  };

  const handleDeleteChef = async (chefId, sellerId) => {
      setChefs(prev => prev.filter(c => c.id !== chefId));
      setReceivedOrders(prev => prev.filter(o => o.type !== 'nitebite'));
      toast("Kitchen closed");
      try {
          await deleteChefFromDb(chefId, sellerId);
      } catch (e) {
          console.error(e);
      }
  };

  // --- WHATSAPP & ORDER HANDLERS ---
  const cleanPhone = (phone) => phone ? phone.replace(/[^0-9]/g, '') : '';

  const handleProductBuy = async (item) => {
    if (!item.sellerPhone) { toast.error("Seller contact missing"); return; }
    
    const text = `Hi! I'm interested in buying "${item.title}" listed on UniStore.`;
    const url = `https://wa.me/${cleanPhone(item.sellerPhone)}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    
    const newOrder = { 
        title: item.title, price: item.price, timestamp: Date.now(), type: item.mode, 
        sellerId: item.sellerId, sellerName: item.seller, sellerPhone: item.sellerPhone, 
        buyerId: user.id, buyerName: user.name, buyerPhone: user.phone, buyerRoom: user.hostel 
    };
    setMyOrders([newOrder, ...myOrders]);
    await addOrderToDb(newOrder);
  };

  const handleChefOrder = async (chef, menuItem) => {
    if (!chef.sellerPhone) { toast.error("Chef contact missing"); return; }
    
    const text = `Hi ${chef.name}! I'd like to order "${menuItem.name}".`;
    const url = `https://wa.me/${cleanPhone(chef.sellerPhone)}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    
    const newOrder = { 
        title: menuItem.name, price: menuItem.price, timestamp: Date.now(), type: 'nitebite', 
        sellerId: chef.sellerId, sellerName: chef.name, sellerRoom: chef.room, sellerPhone: chef.sellerPhone, 
        buyerId: user.id, buyerName: user.name, buyerPhone: user.phone, buyerRoom: user.hostel 
    };
    setMyOrders([newOrder, ...myOrders]);
    await addOrderToDb(newOrder);
  };

  const handleDeleteOrder = async (orderId) => {
      if(!window.confirm("Dismiss this order?")) return;
      setReceivedOrders(prev => prev.filter(o => o.id !== orderId));
      await deleteOrderFromDb(orderId);
  };

  // --- FILTERING ---
  const filteredItems = items.filter(item => {
    const matchesTab = activeTab === 'store' ? item.mode === 'store' : item.mode === 'nitebite';
    const matchesSearch = item.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesHostel = selectedHostel === "" || item.hostel?.includes(selectedHostel);
    const matchesCategory = selectedCategory === "" || item.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesPrice = maxPrice === "" || item.price <= parseInt(maxPrice);
    return matchesTab && matchesSearch && matchesHostel && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'lowToHigh') return a.price - b.price;
    if (sortBy === 'highToLow') return b.price - a.price;
    if (sortBy === 'aToZ') return a.title.localeCompare(b.title);
    if (sortBy === 'newest') return (b.timestamp || 0) - (a.timestamp || 0);
    return 0;
  });

  // --- RENDER ---

  // 1. Loading State
  if (authLoading) return <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50"><div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div><p className="text-gray-500 font-medium animate-pulse">Loading UniStore...</p></div>;

  // 2. Determine Background Class
  const bgPatternClass = activeTab === 'nitebite' ? 'bg-nitebite-pattern' : 'bg-unistore-pattern';

  // 3. Landing Page View
  if (viewState === 'landing') {
      return (
        <>
          <div className={`scrolling-bg-wrapper ${bgPatternClass}`}></div>
          <LandingPage onGetStarted={handleGetStarted} />
        </>
      );
  }

  // 4. Login View
  if (viewState === 'login') {
      return (
        <>
          <div className={`scrolling-bg-wrapper ${bgPatternClass}`}></div>
          <LoginScreen onLogin={(user) => { setUser(user); setViewState('app'); }} onBack={handleBackToLanding} />
        </>
      );
  }

  // 5. Main App View
  const selectedProduct = items.find(item => item.id === selectedProductId) || null;
  const bgClass = activeTab === 'nitebite' 
    ? 'bg-gradient-to-b from-slate-900 to-indigo-950 min-h-screen text-white transition-colors duration-500 relative' 
    : 'bg-gray-50 min-h-screen text-gray-900 transition-colors duration-500 relative';

  return (
    <div className={bgClass}>
      {/* Background */}
      <div className={`scrolling-bg-wrapper ${bgPatternClass}`}></div>

      {/* Toasts */}
      <Toaster position="bottom-center" toastOptions={{ style: { borderRadius: '10px', background: '#333', color: '#fff' } }} />
      
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} toggleAddModal={() => setIsAddModalOpen(true)} toggleChefModal={() => setIsChefModalOpen(true)} onOpenProfile={() => setIsProfileModalOpen(true)} user={user} onLogout={handleLogout} />
      
      <main className="pt-24 pb-20 max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Mobile Tabs */}
        <div className="md:hidden flex mb-6 bg-white/10 backdrop-blur-md p-1 rounded-2xl border border-white/10 shadow-sm">
          <button onClick={() => setActiveTab('store')} className={`flex-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'store' ? 'bg-white text-blue-600 shadow-md scale-[1.02]' : 'text-gray-500'}`}><Sun className="w-4 h-4" /> Day</button>
          <button onClick={() => setActiveTab('nitebite')} className={`flex-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'nitebite' ? 'bg-slate-800 text-white shadow-md scale-[1.02]' : 'text-gray-400'}`}><Moon className="w-4 h-4" /> NiteBite</button>
        </div>
        
        {/* Hero Header */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
        >
          <h1 className="text-4xl font-extrabold mb-2 tracking-tight">
            {activeTab === 'nitebite' 
                ? <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Late Night Cravings? 🌙</span> 
                : <span className="text-gray-800">Campus <span className="text-blue-600">Marketplace</span></span>
            }
          </h1>
          <p className={`text-lg leading-relaxed ${activeTab === 'nitebite' ? 'text-slate-400' : 'text-gray-500'}`}>
            Hi <span className="font-bold">{user.name.split(' ')[0]}</span>! 
            {activeTab === 'nitebite' ? " Find the best snacks and fresh hotpot meals." : " Buy, sell, and explore what's on campus."}
          </p>
        </motion.div>

        {/* Store -> NiteBite Banner */}
        {activeTab === 'store' && (
          <motion.div 
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setActiveTab('nitebite')} 
            className="mb-8 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl shadow-indigo-200 cursor-pointer flex items-center justify-between group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
            <div className="flex items-center gap-4 z-10">
                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm"><Moon className="w-6 h-6 text-white" /></div>
                <div>
                    <p className="font-bold text-lg">Hungry at night?</p>
                    <p className="text-indigo-100 text-sm">Switch to NiteBite mode 🍔</p>
                </div>
            </div>
            <ChevronRight className="w-6 h-6 text-white/70 group-hover:translate-x-1 transition-transform" />
          </motion.div>
        )}

        {/* Hotpot Section */}
        <AnimatePresence mode='wait'>
            {activeTab === 'nitebite' && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                    <HotpotSection chefs={chefs} onOrder={handleChefOrder} onDeleteChef={handleDeleteChef} currentUserId={user.id} />
                </motion.div>
            )}
        </AnimatePresence>

        {/* Sticky Filter Bar */}
        <div className={`sticky top-20 z-30 pb-4 pt-2 -mx-4 px-4 transition-all duration-300 ${activeTab === 'nitebite' ? 'bg-slate-900/95 backdrop-blur-sm' : 'bg-gray-50/95 backdrop-blur-sm'}`}>
            <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1 group">
                    <Search className={`absolute left-4 top-3.5 w-5 h-5 transition-colors ${activeTab === 'nitebite' ? 'text-slate-500 group-focus-within:text-indigo-400' : 'text-gray-400 group-focus-within:text-blue-500'}`} />
                    <input 
                        type="text" 
                        placeholder={activeTab === 'nitebite' ? "Search snacks..." : "Search items..."} 
                        value={searchQuery} 
                        onChange={(e) => setSearchQuery(e.target.value)} 
                        className={`w-full pl-12 pr-4 py-3 rounded-2xl border-0 ring-1 outline-none transition-all shadow-sm ${activeTab === 'nitebite' ? 'bg-slate-800 ring-slate-700 text-white placeholder-slate-500 focus:ring-indigo-500' : 'bg-white ring-gray-200 text-gray-900 focus:ring-blue-500'}`} 
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                    <div className="relative min-w-[140px]"><ArrowUpDown className={`absolute left-3 top-3.5 w-4 h-4 z-10 ${activeTab === 'nitebite' ? 'text-slate-400' : 'text-gray-500'}`} /><select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={`w-full pl-9 pr-4 py-3 rounded-xl text-sm font-medium appearance-none outline-none transition-colors cursor-pointer ${activeTab === 'nitebite' ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-white text-gray-700 hover:bg-gray-100'}`}><option value="newest">Newest</option><option value="lowToHigh">Price: Low</option><option value="highToLow">Price: High</option></select></div>
                    <div className="relative min-w-[140px]"><Filter className={`absolute left-3 top-3.5 w-4 h-4 z-10 ${activeTab === 'nitebite' ? 'text-slate-400' : 'text-gray-500'}`} /><select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className={`w-full pl-9 pr-4 py-3 rounded-xl text-sm font-medium appearance-none outline-none transition-colors cursor-pointer ${activeTab === 'nitebite' ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-white text-gray-700 hover:bg-gray-100'}`}><option value="">Category</option>{(activeTab === 'nitebite' ? NITEBITE_TAGS : DAY_CATEGORIES).map(cat => <option key={cat} value={cat}>{cat}</option>)}</select></div>
                    <div className="relative min-w-[140px]"><MapPin className={`absolute left-3 top-3.5 w-4 h-4 z-10 ${activeTab === 'nitebite' ? 'text-slate-400' : 'text-gray-500'}`} /><select value={selectedHostel} onChange={(e) => setSelectedHostel(e.target.value)} className={`w-full pl-9 pr-4 py-3 rounded-xl text-sm font-medium appearance-none outline-none transition-colors cursor-pointer ${activeTab === 'nitebite' ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-white text-gray-700 hover:bg-gray-100'}`}><option value="">Hostel</option>{HOSTEL_BLOCKS.map(block => <option key={block} value={block}>{block}</option>)}</select></div>
                </div>
            </div>
        </div>
        
        {/* Filter Badges */}
        {(selectedCategory || selectedHostel || maxPrice) && (
          <div className="flex gap-2 mb-6 flex-wrap">
            {selectedCategory && (<span className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${activeTab === 'nitebite' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-blue-100 text-blue-700'}`}>{selectedCategory} <button onClick={() => setSelectedCategory("")}><X className="w-3 h-3" /></button></span>)}
            {selectedHostel && (<span className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${activeTab === 'nitebite' ? 'bg-slate-700 text-slate-300' : 'bg-gray-200 text-gray-700'}`}>{selectedHostel} <button onClick={() => setSelectedHostel("")}><X className="w-3 h-3" /></button></span>)}
            {maxPrice && (<span className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${activeTab === 'nitebite' ? 'bg-slate-700 text-slate-300' : 'bg-gray-200 text-gray-700'}`}>Max: ₹{maxPrice} <button onClick={() => setMaxPrice("")}><X className="w-3 h-3" /></button></span>)}
            <button onClick={() => { setSelectedCategory(""); setSelectedHostel(""); setSearchQuery(""); setMaxPrice(""); setSortBy("newest"); }} className={`text-xs font-medium underline ${activeTab === 'nitebite' ? 'text-slate-400' : 'text-gray-500'}`}>Clear all</button>
          </div>
        )}
        
        {/* Results Subheading */}
        <h2 className={`text-lg font-bold mb-4 flex items-center gap-2 ${activeTab === 'nitebite' ? 'text-slate-300' : 'text-gray-800'}`}>
            {filteredItems.length > 0 ? "Things you might like" : "No items found"}
            {filteredItems.length > 0 && <span className={`text-xs font-normal px-2 py-0.5 rounded-full ${activeTab === 'nitebite' ? 'bg-slate-800 text-slate-400' : 'bg-gray-200 text-gray-600'}`}>{filteredItems.length}</span>}
        </h2>

        {/* Grid */}
        {dataLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[1,2,3,4].map(n => <div key={n} className="h-64 bg-gray-200/10 rounded-2xl animate-pulse"></div>)}
            </div>
        ) : filteredItems.length > 0 ? (
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            <AnimatePresence>
                {filteredItems.map(item => (
                    <motion.div 
                        key={item.id} 
                        layout 
                        initial={{ opacity: 0, scale: 0.9 }} 
                        animate={{ opacity: 1, scale: 1 }} 
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                    >
                        <ProductCard item={item} isNightMode={activeTab === 'nitebite'} onClick={() => setSelectedProductId(item.id)} onCategoryClick={(category) => setSelectedCategory(category)} currentUserId={user.id} />
                    </motion.div>
                ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20 flex flex-col items-center">
              <div className={`w-20 h-20 mb-4 rounded-full flex items-center justify-center ${activeTab === 'nitebite' ? 'bg-slate-800 text-slate-600' : 'bg-gray-100 text-gray-400'}`}><Search className="w-10 h-10" /></div>
              <p className={`${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-500'} font-medium`}>No items found matching your filters.</p>
              <button onClick={() => {setSelectedCategory(""); setSelectedHostel(""); setSearchQuery(""); setMaxPrice("");}} className="mt-4 text-sm text-blue-500 font-bold hover:underline">Clear Filters</button>
          </div>
        )}
      </main>

      {/* Modals & FAB */}
      <ProductDetailModal item={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProductId(null)} onInterest={handleInterest} onCategoryClick={(category) => setSelectedCategory(category)} onBuy={handleProductBuy} currentUserId={user.id} />
      <AddItemModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={handleAddItem} activeTab={activeTab} user={user} />
      <AddChefModal isOpen={isChefModalOpen} onClose={() => setIsChefModalOpen(false)} onAdd={handleAddChef} user={user} />
      <ProfileSettingsModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} user={user} onLogout={handleLogout} allItems={items} onDeleteItem={handleDeleteItem} onUpdateProfile={handleUpdateProfile} onOpenItem={setSelectedProductId} myOrders={myOrders} receivedOrders={receivedOrders} onDeleteOrder={handleDeleteOrder} />

      <div className="md:hidden fixed bottom-6 right-6 flex flex-col gap-4 z-40">
        {activeTab === 'nitebite' && (
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsChefModalOpen(true)} className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl shadow-orange-600/30 bg-orange-600 text-white"><ChefHat className="w-7 h-7" /></motion.button>
        )}
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsAddModalOpen(true)} className={`w-14 h-14 rounded-full flex items-center justify-center shadow-xl shadow-blue-600/30 ${activeTab === 'nitebite' ? 'bg-indigo-600 text-white' : 'bg-blue-600 text-white'}`}><PlusCircle className="w-8 h-8" /></motion.button>
      </div>
    </div>
  );
};

export default App;