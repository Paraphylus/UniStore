import React, { useState, useEffect, useRef } from 'react';
import { Store, Sun, Moon, PlusCircle, ChefHat, User, Settings } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab, toggleAddModal, toggleChefModal, user, onOpenProfile }) => {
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
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${activeTab === 'nitebite' ? 'bg-slate-900/90 border-b border-slate-800 text-white backdrop-blur-md' : 'bg-white/90 border-b border-gray-200 text-gray-800 backdrop-blur-md'}`}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setActiveTab('store')}>
          <div className={`p-2.5 rounded-xl shadow-sm transition-all duration-300 group-hover:scale-105 ${activeTab === 'nitebite' ? 'bg-indigo-600' : 'bg-gradient-to-tr from-blue-700 via-blue-500 to-cyan-400'}`}>
            <Store className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-2xl md:text-3xl tracking-tight flex items-center">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400">Uni</span>Store
          </span>
        </div>

        <div className="hidden md:flex bg-gray-100/10 p-1 rounded-full border border-gray-200/20 backdrop-blur-sm">
          <button onClick={() => setActiveTab('store')} className={`w-32 py-1.5 rounded-full text-sm font-medium transition-all flex items-center justify-center gap-2 ${activeTab === 'store' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}><Sun className="w-4 h-4" /> UniStore</button>
          <button onClick={() => setActiveTab('nitebite')} className={`w-32 py-1.5 rounded-full text-sm font-medium transition-all flex items-center justify-center gap-2 ${activeTab === 'nitebite' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-700'}`}><Moon className="w-4 h-4" /> NiteBite</button>
        </div>

        <div className="flex items-center gap-3">
          {activeTab === 'nitebite' && (<button onClick={toggleChefModal} className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-orange-600 hover:bg-orange-700 text-white transition-all shadow-lg shadow-orange-500/20"><ChefHat className="w-4 h-4" /><span>Start Cooking</span></button>)}
          <button onClick={toggleAddModal} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all shadow-lg ${activeTab === 'nitebite' ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20'}`}><PlusCircle className="w-4 h-4" /><span className="hidden sm:inline">{activeTab === 'nitebite' ? 'Sell Snack' : 'Sell Item'}</span></button>
          <div className="relative" ref={profileRef}>
            <button onClick={() => setShowProfileMenu(!showProfileMenu)} className={`w-10 h-10 rounded-full flex items-center justify-center overflow-hidden border-2 transition-all ${activeTab === 'nitebite' ? 'border-indigo-500/50' : 'border-blue-100 hover:border-blue-300'}`}><img src={user.avatar} alt="Profile" className="w-full h-full object-cover" /></button>
            {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-bold text-gray-900 truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                    <button onClick={() => { onOpenProfile(); setShowProfileMenu(false); }} className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-left flex items-center gap-2"><User className="w-4 h-4" /> Profile & Listings</button>
                    <button onClick={() => { onOpenProfile(); setShowProfileMenu(false); }} className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 text-left flex items-center gap-2"><Settings className="w-4 h-4" /> Settings</button>
                </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;