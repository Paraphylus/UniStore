import React, { useState, useEffect } from 'react';
import { Flame, Utensils, X, MapPin, Clock, Trash2 } from 'lucide-react';
import { getChefStatus } from '../utils/helpers';

const HotpotSection = ({ chefs, onOrder, onDeleteChef, currentUserId }) => {
  const [selectedChef, setSelectedChef] = useState(null);
  const [, setTick] = useState(0);
  useEffect(() => { const timer = setInterval(() => { setTick(t => t + 1); }, 60000); return () => clearInterval(timer); }, []);
  
  const activeChefs = chefs.map(chef => ({...chef, ...getChefStatus(chef.timeSlot)}));

  const handleOrder = (chef, menuItem) => {
    const text = `Hi ${chef.name}! I'd like to order "${menuItem.name}" (₹${menuItem.price}) from your menu.`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(text)}`, '_blank');
    onOrder(chef, menuItem);
  };

  const handleDelete = (e, chef) => {
      e.stopPropagation();
      if(window.confirm("Stop cooking? This will remove your listing and clear your received orders.")) {
          onDeleteChef(chef.id, chef.sellerId);
          if (selectedChef?.id === chef.id) setSelectedChef(null);
      }
  };

  if (activeChefs.length === 0) return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4"><Flame className="w-5 h-5 text-orange-500 animate-pulse" /><h2 className="text-xl font-bold text-white">Hotpot <span className="text-sm font-normal text-slate-400">(Live cooks)</span></h2></div>
      <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 text-center">
          <Utensils className="w-8 h-8 text-slate-600 mx-auto mb-2" />
          <p className="text-slate-400">Kitchens are closed right now.</p>
          <p className="text-xs text-slate-500 mt-2">
            Be the first to cook! Click <span className="text-orange-500 font-bold">Start Cooking</span> above.
          </p>
      </div>
    </div>
  );

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4"><Flame className="w-5 h-5 text-orange-500 animate-pulse" /><h2 className="text-xl font-bold text-white">Hotpot <span className="text-sm font-normal text-slate-400">(Live cooks)</span></h2></div>
      
      <div className="flex overflow-x-auto gap-4 pb-2 scrollbar-hide">
        {activeChefs.map(chef => (
          <div key={chef.id} onClick={() => setSelectedChef(chef)} className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group relative">
            {chef.sellerId === currentUserId && (
                <button 
                    onClick={(e) => handleDelete(e, chef)}
                    className="absolute -top-1 -right-1 z-10 bg-red-600 text-white rounded-full p-1 shadow-md hover:bg-red-700 transition-colors"
                    title="Stop Cooking"
                >
                    <X className="w-3 h-3" />
                </button>
            )}
            <div className={`w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr ${chef.isOpen ? chef.ring : 'from-slate-600 to-slate-700'} transition-all`}>
              <img src={chef.image} alt={chef.name} className={`w-full h-full rounded-full bg-slate-900 border-2 border-slate-900 object-cover ${!chef.isOpen && 'opacity-50'}`} />
            </div>
            <div className="text-center">
              <p className="text-xs font-medium text-white group-hover:text-orange-400 transition-colors">{chef.name}</p>
              <p className={`text-[10px] ${chef.isOpen ? 'text-green-400' : 'text-slate-500'}`}>{chef.label}</p>
            </div>
          </div>
        ))}
      </div>
      
      {/* NEW: Explainer Text */}
      <div className="text-center mt-4 space-y-1">
        <p className="text-xs text-slate-300 font-medium opacity-90">Tap a cook to see their menu & order 🍲</p>
        <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-relaxed">
            <span className="text-indigo-400 font-bold">NiteBite</span> lets students sell homemade late-night meals. 
            <br />
            Want to be a chef? Click <span className="font-bold text-orange-500 border border-orange-500/30 px-1 rounded bg-orange-500/10">Start Cooking</span> in the navbar!
        </p>
      </div>

      {selectedChef && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedChef(null)}>
          <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-sm p-6 relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedChef(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            <div className="text-center mb-6">
              <div className={`w-20 h-20 mx-auto rounded-full p-[2px] bg-gradient-to-tr ${selectedChef.isOpen ? 'from-orange-400 to-red-600' : 'from-slate-600 to-slate-700'} mb-3`}>
                <img src={selectedChef.image} alt={selectedChef.name} className="w-full h-full rounded-full bg-slate-900 border-2 border-slate-900" />
              </div>
              <h3 className="text-xl font-bold text-white">{selectedChef.name}</h3>
              <div className="flex flex-col items-center justify-center gap-1 mt-2">
                <p className="text-slate-400 text-sm flex items-center gap-1"><MapPin className="w-3 h-3" /> {selectedChef.room}</p>
                <p className={`text-xs font-medium flex items-center gap-1 px-2 py-0.5 rounded-full border ${selectedChef.isOpen ? 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' : 'text-slate-500 bg-slate-700/50 border-slate-600'}`}><Clock className="w-3 h-3" /> {selectedChef.timeSlot}</p>
              </div>
            </div>
            <div className="bg-slate-700/50 rounded-xl p-4 mb-6 border border-slate-600">
              <p className="text-xs text-orange-400 uppercase font-bold mb-3">Today's Menu</p>
              <div className="space-y-3 max-h-40 overflow-y-auto pr-1">
                {selectedChef.menu.map(item => (
                  <div key={item.id} className="flex justify-between items-center bg-slate-800/50 p-2 rounded-lg border border-slate-600/50">
                    <p className="text-sm text-white font-medium">{item.name}</p>
                    <div className="flex items-center gap-2">
                        <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-bold">₹{item.price}</span>
                        <button onClick={() => handleOrder(selectedChef, item)} disabled={!selectedChef.isOpen} className={`p-1.5 rounded-full ${selectedChef.isOpen ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-slate-600 text-slate-400 cursor-not-allowed'}`}><Utensils className="w-3 h-3" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {selectedChef.sellerId === currentUserId && (
                <button 
                    onClick={(e) => handleDelete(e, selectedChef)}
                    className="w-full py-3 bg-red-600/20 text-red-400 border border-red-600/50 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-red-600 hover:text-white transition-all mb-2"
                >
                    <Trash2 className="w-4 h-4" /> Stop Cooking (Clear Orders)
                </button>
            )}
            <div className="text-center text-xs text-slate-500">{selectedChef.isOpen ? 'Select a dish to order via WhatsApp' : `Kitchen opens at ${selectedChef.timeSlot.split(' - ')[0]}`}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotpotSection;