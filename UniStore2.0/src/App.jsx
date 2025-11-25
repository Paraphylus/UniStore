import React, { useState, useEffect } from 'react';
import { 
  Sun, Moon, PlusCircle, Search, MapPin, 
  X, ChevronRight, IndianRupee, Filter, 
  ArrowUpDown, ChefHat 
} from 'lucide-react';

import { 
  HOSTEL_BLOCKS, 
  NITEBITE_TAGS, 
  DAY_CATEGORIES 
} from './data/constants';

import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import LoginScreen from './components/LoginScreen';
import HotpotSection from './components/HotpotSection';
import AddItemModal from './components/AddItemModal';
import AddChefModal from './components/AddChefModal';
import ProfileSettingsModal from './components/ProfileSettingsModal';

import { auth, db } from "./firebase"; 
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore"; 
import { 
  fetchItems, 
  addItemToDb, 
  logoutUser, 
  toggleInterestInDb, 
  deleteItemFromDb, 
  updateUserProfile,
  fetchChefs,
  addChefToDb,
  deleteChefFromDb,
  addOrderToDb,
  fetchOrders,
  deleteOrderFromDb
} from "./utils/firebaseFunctions";

const App = () => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true); 
  
  const [activeTab, setActiveTab] = useState('store');
  const [items, setItems] = useState([]); 
  const [chefs, setChefs] = useState([]); 
  const [dataLoading, setDataLoading] = useState(false);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isChefModalOpen, setIsChefModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  
  const [myOrders, setMyOrders] = useState([]); 
  const [receivedOrders, setReceivedOrders] = useState([]);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHostel, setSelectedHostel] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // 1. Auth Listener with DB Fetch
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Fetch full user profile from DB to get the PHONE NUMBER
        try {
            const userRef = doc(db, "users", currentUser.uid);
            const userSnap = await getDoc(userRef);
            const userData = userSnap.exists() ? userSnap.data() : {};

            setUser({
              uid: currentUser.uid,
              id: currentUser.uid,
              name: userData.name || currentUser.displayName || "Student",
              email: currentUser.email,
              avatar: userData.avatar || currentUser.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.email}`,
              phone: userData.phone || "", // Critical for WhatsApp
              hostel: userData.hostel || "KP-1" 
            });
        } catch (e) {
            console.error("Error fetching user profile", e);
            // Fallback if DB fails
            setUser({
                uid: currentUser.uid,
                id: currentUser.uid,
                name: currentUser.displayName,
                email: currentUser.email,
                avatar: currentUser.photoURL,
                phone: ""
            });
        }
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // 2. Fetch Data
  useEffect(() => {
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
        setMyOrders(dbOrders.bought || []); // Safety check
        setReceivedOrders(dbOrders.sold || []); // Safety check
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setDataLoading(false);
      }
    };

    if (user) {
      loadData();
    }
  }, [user, activeTab]); 

  // --- HANDLERS ---

  const handleAddItem = async (newItemData) => {
    const tempId = Date.now();
    const tempItem = { ...newItemData, id: tempId };
    setItems([tempItem, ...items]);

    try {
      const addedItem = await addItemToDb(newItemData);
      setItems(prev => prev.map(i => i.id === tempId ? addedItem : i));
    } catch (e) {
      alert("Failed to save item.");
      setItems(prev => prev.filter(i => i.id !== tempId));
    }
  };

  const handleDeleteItem = async (itemId) => {
    if(!window.confirm("Remove this item?")) return;
    setItems(currentItems => currentItems.filter(item => item.id !== itemId));
    await deleteItemFromDb(itemId);
  };

  const handleInterest = async (itemId) => {
    setItems(prevItems => prevItems.map(item => {
      if (item.id === itemId) {
        const currentInterests = item.interestedUserIds || [];
        const isInterested = currentInterests.includes(user.id);
        const newUserIds = isInterested 
            ? currentInterests.filter(id => id !== user.id) 
            : [...currentInterests, user.id]; 
        
        return { ...item, interestedUserIds: newUserIds };
      }
      return item;
    }));
    await toggleInterestInDb(itemId, user.id, user.name);
  };

  const handleUpdateProfile = async (updatedUser) => {
    setUser(prev => ({ ...prev, ...updatedUser }));
    await updateUserProfile(user.uid, { name: updatedUser.name, avatar: updatedUser.avatar, phone: updatedUser.phone });
  };

  const handleLogout = async () => { 
    await logoutUser();
    setUser(null); 
    setActiveTab('store'); 
    setIsProfileModalOpen(false); 
  };

  const handleAddChef = async (newChefData) => {
      const newChef = { 
          name: newChefData.rawName, 
          room: newChefData.rawRoom, 
          status: "online", 
          timeSlot: newChefData.rawTime, 
          menu: [{ id: Date.now(), name: newChefData.dishName, price: newChefData.dishPrice }], 
          image: newChefData.userAvatar, 
          sellerId: user.id,
          sellerPhone: user.phone // Ensured from updated user state
      };
      const tempId = Date.now().toString();
      setChefs(prev => [...prev, { ...newChef, id: tempId }]);
      try {
          const addedChef = await addChefToDb(newChef);
          setChefs(prev => prev.map(c => c.id === tempId ? addedChef : c));
      } catch (e) {
          alert("Failed to start cooking.");
          setChefs(prev => prev.filter(c => c.id !== tempId));
      }
  };

  const handleDeleteChef = async (chefId, sellerId) => {
      setChefs(prev => prev.filter(c => c.id !== chefId));
      setReceivedOrders(prev => prev.filter(o => o.type !== 'nitebite'));
      try {
          await deleteChefFromDb(chefId, sellerId);
      } catch (e) {
          console.error("Failed to remove chef", e);
      }
  };

  // WhatsApp Helper
  const cleanPhone = (phone) => phone ? phone.replace(/[^0-9]/g, '') : '';

  const handleProductBuy = async (item) => {
    if (!item.sellerPhone) {
        alert("Seller has not provided a contact number.");
        return;
    }
    const text = `Hi! I'm interested in buying "${item.title}" listed on UniStore for ₹${item.price}. Is it still available?`;
    // Updated to generic wa.me link
    const url = `https://wa.me/${cleanPhone(item.sellerPhone)}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    
    const newOrder = { 
        title: item.title, 
        price: item.price, 
        timestamp: Date.now(), 
        type: item.mode, 
        sellerId: item.sellerId, 
        sellerName: item.seller,
        sellerPhone: item.sellerPhone,
        buyerId: user.id,
        buyerName: user.name,
        buyerPhone: user.phone, 
        buyerRoom: user.hostel
    };

    setMyOrders([newOrder, ...myOrders]);

    try {
        await addOrderToDb(newOrder);
    } catch(e) {
        console.error("Failed to save order", e);
    }
  };

  const handleChefOrder = async (chef, menuItem) => {
    if (!chef.sellerPhone) {
        alert("Chef has not provided a contact number.");
        return;
    }
    const text = `Hi ${chef.name}! I'd like to order "${menuItem.name}" (₹${menuItem.price}) from your menu.`;
    // Updated to generic wa.me link
    const url = `https://wa.me/${cleanPhone(chef.sellerPhone)}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    
    const newOrder = { 
        title: menuItem.name, 
        price: menuItem.price, 
        timestamp: Date.now(), 
        type: 'nitebite', 
        sellerId: chef.sellerId,
        sellerName: chef.name, 
        sellerRoom: chef.room, 
        sellerPhone: chef.sellerPhone,
        buyerId: user.id,
        buyerName: user.name,
        buyerPhone: user.phone, 
        buyerRoom: user.hostel
    };

    setMyOrders([newOrder, ...myOrders]);

    try {
        await addOrderToDb(newOrder);
    } catch(e) {
        console.error("Failed to save order", e);
    }
  };

  const handleDeleteOrder = async (orderId) => {
      if(!window.confirm("Dismiss this order?")) return;
      setReceivedOrders(prev => prev.filter(o => o.id !== orderId));
      try {
          await deleteOrderFromDb(orderId);
      } catch(e) {
          console.error("Failed to delete order", e);
      }
  };

  // Filtering Logic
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

  if (authLoading) return <div className="min-h-screen flex items-center justify-center text-blue-600 font-bold">Loading UniStore...</div>;
  if (!user) return <LoginScreen onLogin={(user) => setUser(user)} />;

  const selectedProduct = items.find(item => item.id === selectedProductId) || null;
  const bgClass = activeTab === 'nitebite' ? 'bg-slate-900 min-h-screen' : 'bg-gray-50 min-h-screen';

  return (
    <div className={bgClass}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} toggleAddModal={() => setIsAddModalOpen(true)} toggleChefModal={() => setIsChefModalOpen(true)} onOpenProfile={() => setIsProfileModalOpen(true)} user={user} onLogout={handleLogout} />
      
      <main className="pt-24 pb-20 max-w-6xl mx-auto px-4">
        <div className="md:hidden flex mb-6 bg-gray-200/20 p-1 rounded-xl">
          <button onClick={() => setActiveTab('store')} className={`flex-1 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all ${activeTab === 'store' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}><Sun className="w-4 h-4" /> Day</button>
          <button onClick={() => setActiveTab('nitebite')} className={`flex-1 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all ${activeTab === 'nitebite' ? 'bg-slate-800 text-white shadow-sm' : 'text-gray-500'}`}><Moon className="w-4 h-4" /> NiteBite</button>
        </div>
        
        <div className="mb-8">
          <h1 className={`text-3xl font-bold mb-2 ${activeTab === 'nitebite' ? 'text-white' : 'text-gray-900'}`}>{activeTab === 'nitebite' ? 'Late Night Cravings 🌙' : 'Campus Marketplace'}</h1>
          <p className={`leading-relaxed ${activeTab === 'nitebite' ? 'text-slate-400' : 'text-gray-500'}`}>{activeTab === 'nitebite' ? `Hi ${user.name.split(' ')[0]}! Midnight cravings hitting hard? Find the best snacks and fresh hotpot meals right inside your hostel.` : 'Welcome to UniStore—buy, sell, swap, or just snoop—your hostel’s mini-marketplace where your clutter becomes someone else’s treasure.'}</p>
        </div>

        {activeTab === 'store' && (
          <div onClick={() => setActiveTab('nitebite')} className="mb-8 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl p-4 text-white shadow-lg cursor-pointer transform transition-all hover:scale-[1.01] flex items-center justify-between group">
            <div className="flex items-center gap-3"><div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm"><Moon className="w-5 h-5 text-white" /></div><p className="font-medium text-sm md:text-base">Can't sleep with a hungry tummy? Try <span className="font-bold">NiteBite</span>, your secret food Santa 🎅</p></div>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold group-hover:bg-white/30 transition-colors hidden sm:block">Switch Mode →</span>
          </div>
        )}

        {activeTab === 'nitebite' && <HotpotSection chefs={chefs} onOrder={handleChefOrder} onDeleteChef={handleDeleteChef} currentUserId={user.id} />}

        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="relative flex-1"><Search className={`absolute left-3 top-3 w-5 h-5 ${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-400'}`} /><input type="text" placeholder={activeTab === 'nitebite' ? "Search for chips, maggi..." : "Search for books, calculators..."} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className={`w-full pl-10 pr-4 py-3 rounded-xl border outline-none transition-colors ${activeTab === 'nitebite' ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500' : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'}`} /></div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
             <div className="relative min-w-[140px]"><ArrowUpDown className={`absolute left-3 top-3 w-5 h-5 ${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-400'}`} /><select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={`w-full pl-10 pr-8 py-3 rounded-xl border outline-none appearance-none cursor-pointer transition-colors ${activeTab === 'nitebite' ? 'bg-slate-800 border-slate-700 text-white focus:border-indigo-500' : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'}`}><option value="newest">Newest First</option><option value="lowToHigh">Price: Low to High</option><option value="highToLow">Price: High to Low</option><option value="aToZ">Name: A to Z</option></select><div className={`absolute right-3 top-3.5 pointer-events-none ${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-400'}`}><ChevronRight className="w-4 h-4 rotate-90" /></div></div>
             <div className="relative min-w-[160px]"><Filter className={`absolute left-3 top-3 w-5 h-5 ${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-400'}`} /><select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className={`w-full pl-10 pr-8 py-3 rounded-xl border outline-none appearance-none cursor-pointer transition-colors ${activeTab === 'nitebite' ? 'bg-slate-800 border-slate-700 text-white focus:border-indigo-500' : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'}`}><option value="">All Categories</option>{(activeTab === 'nitebite' ? NITEBITE_TAGS : DAY_CATEGORIES).map(cat => <option key={cat} value={cat}>{cat}</option>)}</select><div className={`absolute right-3 top-3.5 pointer-events-none ${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-400'}`}><ChevronRight className="w-4 h-4 rotate-90" /></div></div>
             <div className="relative min-w-[140px]"><IndianRupee className={`absolute left-3 top-3 w-5 h-5 ${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-400'}`} /><input type="number" min="1" max="100000" placeholder="Max Price" value={maxPrice} onChange={(e) => { const val = parseInt(e.target.value); if(val < 0) return; setMaxPrice(e.target.value); }} className={`w-full pl-10 pr-4 py-3 rounded-xl border outline-none transition-colors ${activeTab === 'nitebite' ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500' : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'}`} /></div>
             <div className="relative min-w-[160px]"><MapPin className={`absolute left-3 top-3 w-5 h-5 ${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-400'}`} /><select value={selectedHostel} onChange={(e) => setSelectedHostel(e.target.value)} className={`w-full pl-10 pr-8 py-3 rounded-xl border outline-none appearance-none cursor-pointer transition-colors ${activeTab === 'nitebite' ? 'bg-slate-800 border-slate-700 text-white focus:border-indigo-500' : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'}`}><option value="">All Hostels</option>{HOSTEL_BLOCKS.map(block => <option key={block} value={block}>{block}</option>)}</select><div className={`absolute right-3 top-3.5 pointer-events-none ${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-400'}`}><ChevronRight className="w-4 h-4 rotate-90" /></div></div>
          </div>
        </div>
        
        {(selectedCategory || selectedHostel || maxPrice) && (
          <div className="flex gap-2 mb-6 flex-wrap">
            {selectedCategory && (<button onClick={() => setSelectedCategory("")} className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold ${activeTab === 'nitebite' ? 'bg-indigo-600 text-white' : 'bg-blue-100 text-blue-700'}`}>Category: {selectedCategory} <X className="w-3 h-3" /></button>)}
            {selectedHostel && (<button onClick={() => setSelectedHostel("")} className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold ${activeTab === 'nitebite' ? 'bg-slate-700 text-slate-300' : 'bg-gray-200 text-gray-700'}`}>Hostel: {selectedHostel} <X className="w-3 h-3" /></button>)}
            {maxPrice && (<button onClick={() => setMaxPrice("")} className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold ${activeTab === 'nitebite' ? 'bg-slate-700 text-slate-300' : 'bg-gray-200 text-gray-700'}`}>Max: ₹{maxPrice} <X className="w-3 h-3" /></button>)}
            <button onClick={() => { setSelectedCategory(""); setSelectedHostel(""); setSearchQuery(""); setMaxPrice(""); setSortBy("newest"); }} className={`text-sm underline ${activeTab === 'nitebite' ? 'text-slate-400' : 'text-gray-500'}`}>Clear all</button>
          </div>
        )}
        
        {/* NEW SUBHEADING */}
        <h2 className={`text-lg font-bold mb-4 ${activeTab === 'nitebite' ? 'text-slate-300' : 'text-gray-800'}`}>Things you might like</h2>

        {dataLoading ? (
            <div className="text-center py-20 text-gray-500">Loading UniStore...</div>
        ) : filteredItems.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredItems.map(item => (<ProductCard key={item.id} item={item} isNightMode={activeTab === 'nitebite'} onClick={() => setSelectedProductId(item.id)} onCategoryClick={(category) => setSelectedCategory(category)} currentUserId={user.id} />))}
          </div>
        ) : (
          <div className="text-center py-20"><div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${activeTab === 'nitebite' ? 'bg-slate-800 text-slate-600' : 'bg-gray-100 text-gray-400'}`}><Search className="w-8 h-8" /></div><p className={`${activeTab === 'nitebite' ? 'text-slate-500' : 'text-gray-500'}`}>No items found matching your filters.</p><button onClick={() => {setSelectedCategory(""); setSelectedHostel(""); setSearchQuery(""); setMaxPrice("");}} className="mt-2 text-blue-500 font-bold">Clear Filters</button></div>
        )}
      </main>

      <ProductDetailModal item={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProductId(null)} onInterest={handleInterest} onCategoryClick={(category) => setSelectedCategory(category)} onBuy={handleProductBuy} currentUserId={user.id} />
      <AddItemModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={handleAddItem} activeTab={activeTab} user={user} />
      <AddChefModal isOpen={isChefModalOpen} onClose={() => setIsChefModalOpen(false)} onAdd={handleAddChef} user={user} />
      <ProfileSettingsModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} user={user} onLogout={handleLogout} allItems={items} onDeleteItem={handleDeleteItem} onUpdateProfile={handleUpdateProfile} onOpenItem={setSelectedProductId} myOrders={myOrders} receivedOrders={receivedOrders} onDeleteOrder={handleDeleteOrder} />

      <div className="md:hidden fixed bottom-6 right-6 flex flex-col gap-4 z-40">
        {activeTab === 'nitebite' && (<button onClick={() => setIsChefModalOpen(true)} className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg bg-orange-600 text-white transition-transform hover:scale-105"><ChefHat className="w-7 h-7" /></button>)}
        <button onClick={() => setIsAddModalOpen(true)} className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 ${activeTab === 'nitebite' ? 'bg-indigo-600 text-white' : 'bg-blue-600 text-white'}`}><PlusCircle className="w-8 h-8" /></button>
      </div>
    </div>
  );
};

export default App;