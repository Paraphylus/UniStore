import React, { useState } from 'react';
import { 
  X, Camera, Store, Star, Bell, Moon, Settings, 
  Trash2, Users, MessageCircle, ShoppingBag, ChefHat, 
  User, LogOut, Save, Phone
} from 'lucide-react';

const ProfileSettingsModal = ({ isOpen, onClose, user, onLogout, allItems, onDeleteItem, onUpdateProfile, onOpenItem, myOrders, receivedOrders, onDeleteOrder }) => {
  const [activeTab, setActiveTab] = useState('listings');
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen || !user) return null;

  // Safety fallback for props
  const itemsList = allItems || [];
  const safeMyOrders = myOrders || [];
  const safeReceivedOrders = receivedOrders || [];

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
        await onUpdateProfile({ ...user, name: editName, phone: editPhone });
        alert("Profile Updated Successfully!");
    } catch(e) {
        alert("Update failed");
    } finally {
        setIsSaving(false);
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if(file.size > 200000) {
        alert("Profile photo must be under 200KB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = async () => {
        setIsSaving(true);
        try {
          await onUpdateProfile({ ...user, avatar: reader.result });
        } catch (e) {
          console.error("Photo save failed", e);
        } finally {
          setIsSaving(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // --- FIXED WHATSAPP LOGIC ---
  const cleanPhone = (phone) => {
      if (!phone) return '';
      return phone.replace(/[^0-9]/g, ''); 
  };

  const openWhatsApp = (phone, text) => {
      if (!phone) {
          alert("Phone number not available.");
          return;
      }
      // Using wa.me is more reliable than api.whatsapp.com
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleReplyToBuyer = (order) => {
     const phone = cleanPhone(order.buyerPhone);
     const text = `Hi ${order.buyerName || 'there'}! I received your order for "${order.title}". I'll deliver it to ${order.buyerRoom}.`;
     openWhatsApp(phone, text);
  };

  const handleReplyToChef = (order) => {
      const phone = cleanPhone(order.sellerPhone);
      const text = `Hi ${order.sellerName || 'Chef'}! I ordered "${order.title}". Any update on the status?`;
      openWhatsApp(phone, text);
  };

  const handleReplyToInterested = (lead) => {
     // Interested leads usually don't store phone numbers in the item array for privacy/size reasons.
     // We open a generic chat so the user can select the contact if they have it saved.
     const text = `Hi ${lead.interestedUserName}! I saw you were interested in my item '${lead.itemTitle}'. Is there anything you'd like to know?`;
     window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };
  // ----------------------------

  const safeImages = (item) => {
    if (item.images && Array.isArray(item.images) && item.images.length > 0) return item.images[0];
    if (item.image) return item.image;
    return "https://via.placeholder.com/400";
  };

  // Data Filters
  const myListings = itemsList.filter(item => item.sellerId === user.id);
  
  // Fix: Added safety check for interestedUserIds
  const myFavourites = itemsList.filter(item => (item.interestedUserIds || []).includes(user.id));
  
  // Fix: Robust mapping to prevent White Screen of Death
  const interestedBuyers = myListings.flatMap(item => {
    const rawIds = item.interestedUserIds || [];
    const rawUsers = item.interestedUsers; // Might be undefined

    // Determine which source to use, ensuring it's an array
    let usersToMap = [];
    
    if (Array.isArray(rawUsers) && rawUsers.length > 0) {
        usersToMap = rawUsers;
    } else if (Array.isArray(rawIds)) {
        usersToMap = rawIds.map(id => ({ uid: id, name: "Student" }));
    }

    return usersToMap.map(u => ({
        itemId: item.id,
        itemTitle: item.title,
        interestedUserId: u.uid,
        interestedUserName: u.name || "Student"
    }));
  });

  // Explicitly filter for NiteBite types
  const myDishOrders = safeMyOrders.filter(o => o.type === 'nitebite');
  const receivedNiteOrders = safeReceivedOrders.filter(o => o.type === 'nitebite');

  const formatDate = (timestamp) => {
      if(!timestamp) return "Just now";
      try {
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) + ", " + date.toLocaleDateString();
      } catch (e) {
        return "Invalid Date";
      }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div className="flex items-center gap-4">
            <div className="relative group cursor-pointer">
              <div className="w-16 h-16 rounded-full border-4 border-white shadow-md overflow-hidden">
                <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <label className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-6 h-6 text-white" />
                <input type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} disabled={isSaving} />
              </label>
            </div>
            <div><h2 className="text-xl font-bold text-gray-800">{user.name}</h2><p className="text-sm text-gray-500">{user.email}</p></div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors"><X className="w-6 h-6 text-gray-500" /></button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 overflow-x-auto scrollbar-hide">
          <button onClick={() => setActiveTab('listings')} className={`flex-1 py-4 px-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${activeTab === 'listings' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-500 hover:text-gray-700'}`}><Store className="w-4 h-4" /> My Listings</button>
          <button onClick={() => setActiveTab('favourites')} className={`flex-1 py-4 px-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${activeTab === 'favourites' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-500 hover:text-gray-700'}`}><Star className="w-4 h-4" /> Favourites</button>
          <button onClick={() => setActiveTab('interested')} className={`flex-1 py-4 px-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${activeTab === 'interested' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-500 hover:text-gray-700'}`}><Bell className="w-4 h-4" /> Interested</button>
          <button onClick={() => setActiveTab('nitebite')} className={`flex-1 py-4 px-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${activeTab === 'nitebite' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-500 hover:text-gray-700'}`}><Moon className="w-4 h-4" /> NiteBite Orders</button>
          <button onClick={() => setActiveTab('settings')} className={`flex-1 py-4 px-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${activeTab === 'settings' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-500 hover:text-gray-700'}`}><Settings className="w-4 h-4" /></button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          
          {/* MY LISTINGS */}
          {activeTab === 'listings' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">Items you are selling</h3>
              {myListings.length === 0 ? (<div className="text-center py-10 text-gray-500"><p>You haven't listed anything yet.</p></div>) : (
                myListings.map(item => (
                  <div key={item.id} onClick={() => { onOpenItem(item.id); onClose(); }} className="flex items-center gap-4 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0"><img src={safeImages(item)} alt={item.title} className="w-full h-full object-cover" /></div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-800 truncate">{item.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-1"><span className="font-medium text-blue-600">₹{item.price}</span><span>•</span><span className="flex items-center gap-1"><Users className="w-3 h-3" /> {(item.interestedUserIds || []).length} interested</span></div>
                    </div>
                    {item.sellerId === user.id && (
                      <button onClick={(e) => { e.stopPropagation(); if (deleteConfirmId === item.id) { onDeleteItem(item.id); setDeleteConfirmId(null); } else { setDeleteConfirmId(item.id); setTimeout(() => setDeleteConfirmId(null), 3000); } }} className={`p-2 rounded-lg transition-all ${deleteConfirmId === item.id ? 'bg-red-600 text-white w-24' : 'text-red-500 hover:bg-red-50'}`} title="Delete Listing">{deleteConfirmId === item.id ? <span className="text-xs font-bold">Confirm?</span> : <Trash2 className="w-5 h-5" />}</button>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* FAVOURITES */}
          {activeTab === 'favourites' && (
             <div className="space-y-4">
               <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">Items you are interested in</h3>
               {myFavourites.length === 0 ? (<div className="text-center py-10 text-gray-500"><p>No favourites yet. Go explore!</p></div>) : (
                 myFavourites.map(item => (
                   <div key={item.id} onClick={() => { onOpenItem(item.id); onClose(); }} className="flex items-center gap-4 p-3 border border-pink-100 bg-pink-50/30 rounded-xl hover:bg-pink-50 transition-colors cursor-pointer">
                     <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0"><img src={safeImages(item)} alt={item.title} className="w-full h-full object-cover" /></div>
                     <div className="flex-1 min-w-0">
                       <h4 className="font-bold text-gray-800 truncate">{item.title}</h4>
                       <div className="flex items-center gap-2 text-sm text-gray-500 mt-1"><span className="font-medium text-blue-600">₹{item.price}</span><span className="text-pink-500 text-xs font-medium px-2 py-0.5 bg-pink-100 rounded-full">Interested</span></div>
                     </div>
                   </div>
                 ))
               )}
             </div>
          )}

          {/* INTERESTED BUYERS */}
          {activeTab === 'interested' && (
             <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">People interested in your items</h3>
                {interestedBuyers.length === 0 ? (<div className="text-center py-10 text-gray-500"><p>No one has shown interest in your items yet.</p></div>) : (
                  interestedBuyers.map((lead, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-3 border border-blue-100 bg-blue-50/30 rounded-xl">
                       <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">{lead.interestedUserName.charAt(0)}</div>
                       <div className="flex-1"><p className="text-sm text-gray-800"><span className="font-bold">{lead.interestedUserName}</span> is interested in</p><p className="font-bold text-gray-900">{lead.itemTitle}</p></div>
                       <button onClick={() => handleReplyToInterested(lead)} className="text-blue-600 text-xs font-bold hover:underline flex items-center gap-1"><MessageCircle className="w-3 h-3" /> Reply</button>
                    </div>
                  ))
                )}
             </div>
          )}

          {/* NITEBITE ORDERS */}
          {activeTab === 'nitebite' && (
            <div className="space-y-8">
              
              {/* Dish Ordered (I am Buyer) */}
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase mb-3 flex items-center gap-2"><ShoppingBag className="w-4 h-4" /> Dish Ordered</h3>
                {myDishOrders.length === 0 ? <p className="text-sm text-gray-400 italic">No dishes ordered yet.</p> : (
                  <div className="space-y-3">
                    {myDishOrders.map(order => (
                      <div key={order.id} className="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                        <div className="flex justify-between items-center mb-2">
                            <div>
                                <p className="font-bold text-gray-800">{order.title}</p>
                                <p className="text-xs text-gray-500">{formatDate(order.timestamp)}</p>
                            </div>
                            <span className="font-bold text-indigo-700">₹{order.price}</span>
                        </div>
                        
                        <div className="bg-white p-2 rounded border border-indigo-100 text-xs mb-2">
                            <p className="text-gray-500 font-bold uppercase">Prepared By:</p>
                            <p className="font-medium text-gray-800">{order.sellerName || "Chef"}</p>
                            <p className="text-gray-600">Room: {order.sellerRoom || "Unknown"}</p>
                        </div>

                        <button 
                            onClick={() => handleReplyToChef(order)}
                            className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                        >
                            <MessageCircle className="w-4 h-4" /> Chat with Chef
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Kitchen Orders (I am Chef) - EXPLICITLY NITEBITE ONLY */}
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase mb-3 flex items-center gap-2"><ChefHat className="w-4 h-4" /> Kitchen Orders (Received)</h3>
                {receivedNiteOrders.length === 0 ? <p className="text-sm text-gray-400 italic">No kitchen orders received yet.</p> : (
                  <div className="space-y-3">
                    {receivedNiteOrders.map(order => (
                      <div 
                        key={order.id} 
                        className="p-3 bg-orange-50 rounded-lg border border-orange-200"
                      >
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <p className="font-bold text-gray-800 text-lg">{order.title}</p>
                                <p className="text-sm text-orange-800 font-medium">₹{order.price}</p>
                            </div>
                            <div className="text-right text-xs text-gray-500">
                                {formatDate(order.timestamp)}
                                <button 
                                    onClick={(e) => { e.stopPropagation(); onDeleteOrder(order.id); }}
                                    className="block mt-1 text-red-500 font-bold hover:underline ml-auto"
                                >
                                    <Trash2 className="w-4 h-4 inline" /> Clear
                                </button>
                            </div>
                        </div>

                        <div className="bg-white p-2 rounded-md border border-gray-100 mb-2 text-sm">
                            <p className="text-gray-500 text-xs uppercase font-bold mb-1">Deliver To:</p>
                            <p><span className="font-bold">{order.buyerName}</span></p>
                            <p className="text-gray-600">Room: {order.buyerRoom}</p>
                        </div>

                        <button 
                            onClick={() => handleReplyToBuyer(order)}
                            className="w-full py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                        >
                            <MessageCircle className="w-4 h-4" /> Reply on WhatsApp
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Display Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number (Required to Sell)</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input 
                        type="tel" 
                        placeholder="e.g. 919876543210" 
                        value={editPhone} 
                        onChange={(e) => setEditPhone(e.target.value)} 
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Include country code (e.g., 91 for India) without +</p>
                </div>

                <div className="pt-4 flex justify-end">
                  <button type="submit" disabled={isSaving} className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center gap-2">
                    {isSaving ? "Saving..." : <><Save className="w-4 h-4" /> Save Changes</>}
                  </button>
                </div>
              </form>
              <div className="pt-6 border-t border-gray-100">
                <button onClick={onLogout} className="w-full py-3 border border-red-200 text-red-600 font-bold rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                  <LogOut className="w-5 h-5" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileSettingsModal;