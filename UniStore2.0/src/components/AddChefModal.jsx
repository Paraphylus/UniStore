import React, { useState, useEffect } from 'react';
import { X, ChefHat } from 'lucide-react';
import { HOSTEL_BLOCKS } from '../data/constants';

const AddChefModal = ({ isOpen, onClose, onAdd, user }) => {
  const getSmartTimes = () => {
    const now = new Date();
    const start = now.toTimeString().slice(0, 5); 
    now.setHours(now.getHours() + 2);
    const end = now.toTimeString().slice(0, 5);
    return { start, end };
  };

  const [formData, setFormData] = useState({ 
    name: '', 
    hostel: HOSTEL_BLOCKS[0], 
    room: '', 
    special: '', 
    price: '', 
    startTime: '', 
    endTime: '' 
  });
  
  useEffect(() => {
    if(isOpen && user) {
        const times = getSmartTimes();
        setFormData(prev => ({ 
            ...prev, 
            name: user.name, 
            startTime: times.start, 
            endTime: times.end 
        }));
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // NEW: Enforce Phone Number
    if (!user.phone) {
        alert("Please add your WhatsApp number in Profile Settings before starting a kitchen.");
        return;
    }

    onAdd({ 
        rawName: formData.name, 
        rawRoom: `${formData.hostel} - ${formData.room}`, 
        rawTime: `${formData.startTime} - ${formData.endTime}`, 
        dishName: formData.special, 
        dishPrice: formData.price, 
        userAvatar: user.avatar,
        // Phone is accessed from user object in App.jsx or here, passing user is safer logic 
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-md p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            <div className="flex items-center gap-2 mb-6"><ChefHat className="w-6 h-6 text-orange-500" /><h2 className="text-2xl font-bold text-white">Start Cooking</h2></div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1">Chef Name / Alias</label><input required type="text" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg focus:border-orange-500 outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} /></div>
                <div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-slate-300 mb-1">Hostel</label><select className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" value={formData.hostel} onChange={e => setFormData({...formData, hostel: e.target.value})}>{HOSTEL_BLOCKS.map(block => <option key={block} value={block}>{block}</option>)}</select></div><div><label className="block text-sm font-medium text-slate-300 mb-1">Room</label><input required type="text" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" placeholder="101" value={formData.room} onChange={e => setFormData({...formData, room: e.target.value})} /></div></div>
                <div className="p-4 bg-slate-700/50 rounded-xl border border-slate-600"><p className="text-xs text-orange-400 uppercase font-bold mb-3">Add to Menu</p><div className="space-y-3"><div><label className="block text-sm font-medium text-slate-300 mb-1">Dish Name</label><input required type="text" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" placeholder="e.g. Cheese Maggi" value={formData.special} onChange={e => setFormData({...formData, special: e.target.value})} /></div><div><label className="block text-sm font-medium text-slate-300 mb-1">Price (₹)</label><input required type="number" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" placeholder="50" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} /></div></div></div>
                <div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-slate-300 mb-1">Start Time</label><input required type="time" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} /></div><div><label className="block text-sm font-medium text-slate-300 mb-1">End Time</label><input required type="time" className="w-full p-2.5 bg-slate-900 border border-slate-600 text-white rounded-lg outline-none" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} /></div></div>
                <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg transition-colors mt-2">Add to Hotpot</button>
            </form>
        </div>
    </div>
  );
};

export default AddChefModal;