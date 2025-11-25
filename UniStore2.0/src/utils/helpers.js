// src/utils/helpers.js

export const isChefActive = (timeSlot) => {
  if (!timeSlot) return false;
  try {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const [startStr, endStr] = timeSlot.split(' - ');
    
    const parseTime = (tStr) => {
      if (!tStr) return 0;
      if (!tStr.toLowerCase().includes('m')) {
         const [hours, minutes] = tStr.split(':').map(Number);
         return hours * 60 + minutes;
      }
      const [time, period] = tStr.split(' ');
      let [hours, minutes] = time.split(':').map(Number);
      if (period === 'PM' && hours !== 12) hours += 12;
      if (period === 'AM' && hours === 12) hours = 0;
      return hours * 60 + minutes;
    };

    const startMinutes = parseTime(startStr);
    const endMinutes = parseTime(endStr);

    if (endMinutes < startMinutes) {
      return currentMinutes >= startMinutes || currentMinutes <= endMinutes;
    }
    return currentMinutes >= startMinutes && currentMinutes <= endMinutes;
  } catch (e) {
    console.error("Time parse error", e);
    return false; 
  }
};

export const getChefStatus = (timeSlot) => {
  if (!timeSlot) return { isOpen: false, label: "Offline", subLabel: "" };
  
  try {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    
    const [startStr, endStr] = timeSlot.split(' - ');
    
    const parseToMinutes = (tStr) => {
      if (!tStr) return 0;
      if (!tStr.toLowerCase().includes('m')) {
         const [hours, minutes] = tStr.split(':').map(Number);
         return hours * 60 + minutes;
      }
      const [time, period] = tStr.split(' ');
      let [hours, minutes] = time.split(':').map(Number);
      if (period === 'PM' && hours !== 12) hours += 12;
      if (period === 'AM' && hours === 12) hours = 0;
      return hours * 60 + minutes;
    };

    const startMinutes = parseToMinutes(startStr);
    const endMinutes = parseToMinutes(endStr);

    let isOpen = false;
    if (endMinutes < startMinutes) {
      // Overnight shift
      isOpen = currentMinutes >= startMinutes || currentMinutes <= endMinutes;
    } else {
      // Same day shift
      isOpen = currentMinutes >= startMinutes && currentMinutes <= endMinutes;
    }

    if (isOpen) {
      return { isOpen: true, label: "Cooking Now", color: "text-green-400", ring: "from-orange-400 to-red-600" };
    } else {
      return { isOpen: false, label: `Opens ${startStr}`, color: "text-slate-500", ring: "from-slate-600 to-slate-700" };
    }

  } catch (e) {
    console.error("Time parse error", e);
    return { isOpen: false, label: "Offline", color: "text-slate-500", ring: "from-slate-600 to-slate-700" }; 
  }
};