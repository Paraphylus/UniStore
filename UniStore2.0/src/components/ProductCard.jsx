import React from 'react';
import { MapPin, Users } from 'lucide-react';

const ProductCard = ({ item, isNightMode, onClick, onCategoryClick, currentUserId }) => {
  const displayImage = (item.images && item.images.length > 0) ? item.images[0] : item.image;
  const isLikedByMe = (item.interestedUserIds || []).includes(currentUserId);

  return (
    <div 
        onClick={onClick} 
        className={`group relative rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full flex flex-col ${isNightMode ? 'bg-slate-800 border border-slate-700 hover:shadow-lg hover:shadow-indigo-500/20' : 'bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-200/50'}`}
    >
      {/* Image Section */}
      <div className="h-48 overflow-hidden relative bg-gray-100">
        <img src={displayImage} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" loading="lazy" />
        
        {/* Category Tag */}
        <div className="absolute top-2 right-2 z-10">
            <button onClick={(e) => { e.stopPropagation(); onCategoryClick(item.category); }} className={`text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md transition-colors ${isNightMode ? 'bg-black/60 text-indigo-300 border border-white/10' : 'bg-white/90 text-blue-600 shadow-sm'}`}>
                {item.category}
            </button>
        </div>
        
        {/* Dark Gradient Overlay at bottom of image */}
        <div className={`absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t ${isNightMode ? 'from-slate-900' : 'from-black/40'} to-transparent opacity-60`}></div>
        
        {item.images && item.images.length > 1 && (<div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full border border-white/20">+{item.images.length - 1}</div>)}
      </div>

      {/* Content Section */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2">
            <h3 className={`font-bold text-sm md:text-base line-clamp-2 leading-tight ${isNightMode ? 'text-slate-100' : 'text-gray-800'}`}>{item.title}</h3>
        </div>
        
        <div className="mt-auto">
            <div className="flex items-baseline gap-1.5 mb-3">
                <span className={`text-lg font-extrabold ${isNightMode ? 'text-indigo-400' : 'text-blue-600'}`}>₹{item.price}</span>
                {item.originalPrice && <span className="text-xs text-gray-400 line-through">₹{item.originalPrice}</span>}
            </div>
            
            <div className={`flex items-center justify-between text-xs pt-3 border-t ${isNightMode ? 'border-slate-700 text-slate-400' : 'border-gray-100 text-gray-500'}`}>
                <div className="flex items-center gap-1 truncate max-w-[60%]">
                    <MapPin className="w-3 h-3 flex-shrink-0" /> 
                    <span className="truncate">{item.hostel}</span>
                </div>
                <div className={`flex items-center gap-1 ${isLikedByMe ? 'text-pink-500 font-bold' : ''}`}>
                    <Users className="w-3 h-3" /> 
                    {(item.interestedUserIds || []).length}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;