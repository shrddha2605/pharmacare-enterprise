import React, { createContext, useState, useContext, useEffect } from 'react';

const AppDataContext = createContext();

export const useAppData = () => useContext(AppDataContext);

export const AppDataProvider = ({ children }) => {
  const [role, setRole] = useState('Admin'); // Admin, Pharmacist, Staff
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  
  // Dummy data for AI-enhanced Inventory
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Paracetamol 500mg', stock: 150, expiry: '2026-10-12', price: 1.5, category: 'Painkiller', predictedDemand: 'High' },
    { id: 2, name: 'Amoxicillin 250mg', stock: 20, expiry: '2024-05-01', price: 5.0, category: 'Antibiotic', predictedDemand: 'Medium' }, // Low stock, near expiry
    { id: 3, name: 'Cetirizine 10mg', stock: 300, expiry: '2027-01-20', price: 0.8, category: 'Antiallergic', predictedDemand: 'Low' },
    { id: 4, name: 'Ibuprofen 400mg', stock: 50, expiry: '2025-08-15', price: 2.0, category: 'Painkiller', predictedDemand: 'High' },
    { id: 5, name: 'Aspirin 75mg', stock: 120, expiry: '2026-11-30', price: 1.2, category: 'Blood Thinner', predictedDemand: 'Medium' }
  ]);

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // Cart Logic
  const addToCart = (medicine) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === medicine.id);
      if (existing) {
        return prev.map(item => item.id === medicine.id ? { ...item, qty: (item.qty || 1) + 1 } : item);
      } else {
        return [...prev, { ...medicine, qty: 1 }];
      }
    });
  };

  const updateCartQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = (item.qty || 1) + delta;
        return { ...item, qty: newQty > 0 ? newQty : 0 };
      }
      return item;
    }).filter(item => item.qty > 0)); // Auto remove if qty hits 0
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Wishlist Logic
  const toggleWishlist = (medicine) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === medicine.id);
      if (exists) {
        return prev.filter(item => item.id !== medicine.id);
      } else {
        return [...prev, medicine];
      }
    });
  };

  // Inventory Logic
  const addInventoryItem = (newItem) => {
    setInventory(prev => [...prev, { ...newItem, id: Date.now() }]);
  };

  const deleteInventoryItem = (id) => {
    setInventory(prev => prev.filter(item => item.id !== id));
  };

  // Mock checking offline status
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <AppDataContext.Provider value={{ 
      role, setRole, 
      isOffline, 
      inventory, setInventory, addInventoryItem, deleteInventoryItem,
      cart, setCart, addToCart, updateCartQty, removeFromCart,
      wishlist, toggleWishlist
    }}>
      {children}
    </AppDataContext.Provider>
  );
};
