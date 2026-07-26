// Generate available time slots for a given date and service duration
export const generateTimeSlots = (date, serviceDuration = 20) => {
  const slots = [];
  const salonOpenTime = 9; // 9:00 AM
  const salonCloseTime = 20; // 8:00 PM
  
  // Convert date to local date if needed
  const slotDate = new Date(date);
  
  // Check if it's a past date
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  slotDate.setHours(0, 0, 0, 0);
  
  if (slotDate < today) {
    return [];
  }
  
  // For today, start from current time + 30 minutes
  let startHour = salonOpenTime;
  let startMinute = 0;
  
  if (slotDate.getTime() === today.getTime()) {
    const now = new Date();
    startHour = now.getHours();
    startMinute = Math.ceil(now.getMinutes() / 20) * 20;
    
    if (startMinute === 60) {
      startHour += 1;
      startMinute = 0;
    }
    
    // Add buffer of 30 minutes
    startMinute += 30;
    if (startMinute >= 60) {
      startHour += 1;
      startMinute = 0;
    }
  }
  
  // Generate slots every 20 minutes
  let currentHour = startHour;
  let currentMinute = startMinute;
  
  while (currentHour < salonCloseTime) {
    const endHour = currentHour;
    let endMinute = currentMinute + serviceDuration;
    
    if (endMinute >= 60) {
      endMinute -= 60;
    }
    
    // Check if slot ends before closing time
    if (currentHour < salonCloseTime && (currentHour < salonCloseTime - 1 || currentMinute + serviceDuration <= 0)) {
      const startTime = `${String(currentHour).padStart(2, '0')}:${String(currentMinute).padStart(2, '0')}`;
      const endTime = `${String(endHour).padStart(2, '0')}:${String(endMinute).padStart(2, '0')}`;
      slots.push({
        start: startTime,
        end: endTime,
        display: `${startTime} - ${endTime}`
      });
    }
    
    currentMinute += 20;
    if (currentMinute >= 60) {
      currentHour += 1;
      currentMinute -= 60;
    }
  }
  
  return slots;
};

// Generate booking ID
export const generateBookingId = () => {
  const prefix = 'BK';
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `${prefix}${timestamp}${random}`;
};

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(amount);
};
