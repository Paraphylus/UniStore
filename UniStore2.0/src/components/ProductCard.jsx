import React from 'react';
import { MapPin, Users } from 'lucide-react';

const ProductCard = ({ item, isNightMode, onClick, onCategoryClick, currentUserId }) => {
  const displayImage = (item.images && item.images.length > 0) ? item.images[0] : item.image;
  
  // FIX: Added safety check (|| []) to prevent crash if array is undefined in DB
  const isLikedByMe = (item.interestedUserIds || []).includes(currentUserId);

  return (
    <div onClick={onClick} className={`group relative rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer ${isNightMode ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-100 shadow-sm hover:shadow-md'}`}>
      <div className="h-48 overflow-hidden relative">
        <img src={displayImage} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-2 right-2"><button onClick={(e) => { e.stopPropagation(); onCategoryClick(item.category); }} className={`text-xs font-bold px-2 py-1 rounded-full transition-colors hover:bg-opacity-80 ${isNightMode ? 'bg-black/70 text-indigo-400 hover:bg-black/90' : 'bg-white/90 text-blue-600 hover:bg-white'}`}>{item.category}</button></div>
        {item.images && item.images.length > 1 && (<div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded-full">+{item.images.length - 1}</div>)}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2"><h3 className={`font-semibold line-clamp-1 ${isNightMode ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3></div>
        <div className="flex items-baseline gap-2 mb-3"><span className={`text-lg font-bold ${isNightMode ? 'text-indigo-400' : 'text-blue-600'}`}>₹{item.price}</span></div>
        <div className="flex items-center justify-between text-xs text-gray-500"><div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.hostel}</div><div className={`flex items-center gap-1 ${isLikedByMe ? 'text-red-500 font-bold' : ''}`}><Users className="w-3 h-3" /> {item.interestedUserIds ? item.interestedUserIds.length : 0} interested</div></div>
      </div>
    </div>
  );
};

export default ProductCard;