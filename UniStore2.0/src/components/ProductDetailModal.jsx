import React, { useState } from 'react';
import { 
  X, Maximize2, ChevronLeft, ChevronRight, 
  Tag, CheckCircle, Lock, Info, MapPin, 
  Heart, MessageCircle 
} from 'lucide-react';

const ProductDetailModal = ({ item, isOpen, onClose, onInterest, onCategoryClick, onBuy, currentUserId }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isEnlarged, setIsEnlarged] = useState(false);

  if (!isOpen || !item) return null;

  const images = (item.images && item.images.length > 0) ? item.images : [item.image];
  const isNightMode = item.mode === 'nitebite';
  
  // FIX: Added safety check for undefined array
  const isLiked = (item.interestedUserIds || []).includes(currentUserId);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
      {isEnlarged && (
          <div className="fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-4" onClick={() => setIsEnlarged(false)}>
              <button className="absolute top-6 right-6 text-white p-2 hover:bg-white/10 rounded-full"><X className="w-8 h-8" /></button>
              <img src={images[selectedImageIndex]} alt="Enlarged" className="max-w-full max-h-[90vh] object-contain" onClick={(e) => e.stopPropagation()} />
          </div>
      )}
      <div className={`relative w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row ${isNightMode ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'}`} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="fixed top-4 right-4 md:absolute md:top-4 md:right-4 z-50 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white transition-colors shadow-lg"><X className="w-6 h-6" /></button>
        <div className="md:w-1/2 relative bg-black flex flex-col">
          <div className="relative h-64 md:h-full group">
              <img src={images[selectedImageIndex]} alt={item.title} className="w-full h-full object-cover cursor-zoom-in" onClick={() => setIsEnlarged(true)} />
              <button onClick={() => setIsEnlarged(true)} className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"><Maximize2 className="w-4 h-4" /></button>
              {images.length > 1 && (
                  <>
                    <button onClick={(e) => { e.stopPropagation(); setSelectedImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1)); }} className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70"><ChevronLeft className="w-5 h-5" /></button>
                    <button onClick={(e) => { e.stopPropagation(); setSelectedImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1)); }} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70"><ChevronRight className="w-5 h-5" /></button>
                  </>
              )}
          </div>
          {images.length > 1 && (
              <div className="flex gap-2 p-2 overflow-x-auto bg-black/20">
                  {images.map((img, idx) => (
                      <button key={idx} onClick={() => setSelectedImageIndex(idx)} className={`w-12 h-12 rounded-md overflow-hidden border-2 flex-shrink-0 ${selectedImageIndex === idx ? 'border-white' : 'border-transparent opacity-60'}`}>
                          <img src={img} className="w-full h-full object-cover" alt={`thumbnail ${idx}`} />
                      </button>
                  ))}
              </div>
          )}
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2 pointer-events-none">
              <span className="px-3 py-1 bg-black/60 text-white text-xs font-bold rounded-full backdrop-blur-sm border border-white/10 flex items-center gap-1"><Tag className="w-3 h-3" /> {item.category}</span>
              {item.negotiable ? (
                  <span className="px-3 py-1 bg-green-500/90 text-white text-xs font-bold rounded-full backdrop-blur-sm flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Negotiable</span>
              ) : (
                  <span className="px-3 py-1 bg-red-500/90 text-white text-xs font-bold rounded-full backdrop-blur-sm flex items-center gap-1"><Lock className="w-3 h-3" /> Fixed Price</span>
              )}
          </div>
        </div>
        
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col">
          <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">{item.title}</h2>
              <div className="flex items-baseline gap-3"><span className={`text-3xl font-bold ${isNightMode ? 'text-indigo-400' : 'text-blue-600'}`}>₹{item.price}</span></div>
          </div>
          
          <div className={`grid grid-cols-2 gap-4 mb-6 p-4 rounded-xl ${isNightMode ? 'bg-slate-700/50' : 'bg-gray-50'}`}>
              <div><p className="text-xs text-gray-500 uppercase font-bold mb-1">Quantity</p><p className="font-medium">{item.quantity} Item{item.quantity > 1 ? 's' : ''}</p></div>
              {!isNightMode && (<div><p className="text-xs text-gray-500 uppercase font-bold mb-1">Condition</p><p className="font-medium truncate">{item.condition || 'Good'}</p></div>)}
          </div>
          
          <div className="mb-6 flex-grow">
              <p className="text-xs text-gray-500 uppercase font-bold mb-2 flex items-center gap-1"><Info className="w-3 h-3" /> Description</p>
              <p className={`text-sm leading-relaxed ${isNightMode ? 'text-slate-300' : 'text-gray-600'}`}>{item.description}</p>
          </div>
          
          <div className={`flex items-center gap-3 mb-6 p-3 rounded-lg border ${isNightMode ? 'border-slate-600 bg-slate-700/30' : 'border-gray-100 bg-white'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${isNightMode ? 'bg-indigo-900 text-indigo-200' : 'bg-blue-100 text-blue-600'}`}>{item.seller.charAt(0)}</div>
              <div><p className="text-sm font-bold">{item.seller}</p><p className="text-xs text-gray-500 flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.hostel} - Room {item.room}</p></div>
          </div>
          
          <div className="space-y-3 mt-auto">
            <button onClick={() => onInterest(item.id)} className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${isLiked ? 'bg-red-100 text-red-600 border border-red-200' : isNightMode ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}>
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />{isLiked ? "Interested!" : "I'm Interested"}
            </button>
            <div className="text-center text-xs text-gray-500 mb-2"><span className="font-bold text-blue-500">{(item.interestedUserIds || []).length} people</span> are interested.{isLiked && " Seller has been notified."}</div>
            <button onClick={() => onBuy(item)} className={`w-full py-3.5 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 active:translate-y-0 ${isNightMode ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/25' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/25'}`}>
                <MessageCircle className="w-5 h-5" /> Chat to Buy
            </button>
            <button onClick={onClose} className="md:hidden w-full py-3 text-gray-500 text-sm font-medium hover:text-gray-800">Close View</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;