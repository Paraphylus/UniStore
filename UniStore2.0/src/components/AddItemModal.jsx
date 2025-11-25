import React, { useState, useEffect } from 'react';
import { X, Camera } from 'lucide-react';
import { HOSTEL_BLOCKS, NITEBITE_TAGS } from '../data/constants';

const AddItemModal = ({ isOpen, onClose, onAdd, activeTab, user }) => {
  const [imagePreviews, setImagePreviews] = useState([]); 
  const [formData, setFormData] = useState({ title: '', price: '', category: activeTab === 'nitebite' ? 'packaged' : 'books', mode: activeTab, hostel: HOSTEL_BLOCKS[0], room: '', quantity: 1, description: '', negotiable: activeTab === 'store', condition: '' });
  
  useEffect(() => { 
      if(isOpen) { 
          setFormData(prev => ({ ...prev, mode: activeTab, category: activeTab === 'nitebite' ? 'packaged' : 'books', negotiable: activeTab === 'store', condition: '' })); 
          setImagePreviews([]);
      } 
  }, [isOpen, activeTab]);

  if (!isOpen) return null;

  // ... (Image handling code remains same)
  const handleImageChange = (e) => { 
      const files = Array.from(e.target.files); 
      const validFiles = files.filter(file => {
          if (file.size > 200000) { 
              alert(`File ${file.name} is too large.`);
              return false;
          }
          return true;
      });
      const remainingSlots = 10 - imagePreviews.length; 
      const filesToProcess = validFiles.slice(0, remainingSlots); 
      filesToProcess.forEach(file => { 
          const reader = new FileReader(); 
          reader.onloadend = () => { setImagePreviews(prev => [...prev, reader.result]); }; 
          reader.readAsDataURL(file); 
      }); 
  };
  const removeImage = (index) => { setImagePreviews(prev => prev.filter((_, i) => i !== index)); };

  const handleSubmit = (e) => { 
      e.preventDefault(); 
      
      // NEW: Enforce Phone Number
      if (!user.phone) {
          alert("Please add your WhatsApp number in Profile Settings before selling items.");
          return;
      }

      if(!formData.title || !formData.price || !formData.hostel || !formData.room) { 
          alert("Please fill in all required fields."); 
          return; 
      }

      const finalImages = imagePreviews.length > 0 
        ? imagePreviews 
        : ["https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=400"];

      onAdd({ 
          ...formData, 
          id: Date.now(), 
          seller: user.name, 
          sellerId: user.id, 
          sellerPhone: user.phone, // NEW: Using validated phone
          images: finalImages, 
          originalPrice: null, 
          interestedCount: 0, 
          isLiked: false, 
          interestedUserIds: [], 
          timestamp: Date.now() 
      }); 
      onClose(); 
  };

  const isNiteBite = activeTab === 'nitebite';

  // ... (Render method remains the same, just referencing handleSubmit)
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className={`bg-white rounded-2xl w-full max-w-md p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto ${isNiteBite ? 'border-4 border-indigo-600' : ''}`}>
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{isNiteBite ? 'Sell Late Night Snack 🌙' : 'Sell an Item'}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* ... All inputs from previous version ... */}
                {/* Including Image upload, Title, Price, Quantity, Conditon, Category, Hostel, Description */}
                {/* I am abbreviating the render here because it is identical to previous AddItemModal, logic change was in handleSubmit */}
                
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Product Images (Max 10)</label><div className="flex items-center gap-2 overflow-x-auto pb-2"><label className="flex flex-col items-center justify-center w-24 h-24 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 flex-shrink-0"><Camera className="w-6 h-6 text-gray-400" /><span className="text-xs text-gray-500 mt-1">Add</span><input type="file" className="hidden" accept="image/*" multiple onChange={handleImageChange} disabled={imagePreviews.length >= 10}/></label>{imagePreviews.map((img, idx) => (<div key={idx} className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0 group"><img src={img} alt="Preview" className="w-full h-full object-cover" /><button type="button" onClick={() => removeImage(idx)} className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><X className="w-3 h-3" /></button></div>))}</div></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Product Title <span className="text-red-500">*</span></label><input required type="text" className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Item Name" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} /></div>
                <div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label><input required type="number" className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label><input required type="number" min="1" className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={formData.quantity} onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})} /></div></div>
                {!isNiteBite && (<div><label className="block text-sm font-medium text-gray-700 mb-1">Item Condition</label><input type="text" maxLength="15" className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Good" value={formData.condition} onChange={e => setFormData({...formData, condition: e.target.value})} /></div>)}
                {isNiteBite ? (<div><label className="block text-sm font-medium text-gray-700 mb-2">Category</label><div className="flex flex-wrap gap-2">{NITEBITE_TAGS.map(tag => (<button key={tag} type="button" onClick={() => setFormData({...formData, category: tag})} className={`px-3 py-1.5 rounded-full text-xs font-bold border ${formData.category === tag ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border-gray-200'}`}>{tag}</button>))}</div></div>) : (<div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Category</label><select className="w-full p-2.5 border border-gray-300 rounded-lg outline-none" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}><option value="books">Books</option><option value="electronics">Electronics</option><option value="clothing">Clothing</option><option value="misc">Other</option></select></div></div>)}
                <div className="grid grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Hostel</label><select required className="w-full p-2.5 border border-gray-300 rounded-lg outline-none" value={formData.hostel} onChange={e => setFormData({...formData, hostel: e.target.value})}>{HOSTEL_BLOCKS.map(block => <option key={block} value={block}>{block}</option>)}</select></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Room</label><input required type="text" className="w-full p-2.5 border border-gray-300 rounded-lg outline-none" placeholder="101" value={formData.room} onChange={e => setFormData({...formData, room: e.target.value})} /></div></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label><textarea required rows="3" className="w-full p-2.5 border border-gray-300 rounded-lg outline-none" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} /></div>
                <div className="pt-2"><button type="submit" className={`w-full text-white font-bold py-3 rounded-lg transition-colors ${isNiteBite ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-blue-600 hover:bg-blue-700'}`}>{isNiteBite ? 'List Snack' : 'List Item'}</button></div>
            </form>
        </div>
    </div>
  );
};

export default AddItemModal;