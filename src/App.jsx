import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppDataProvider } from './context/AppDataContext';
import Layout from './components/Layout';
import CustomerLayout from './components/CustomerLayout';
import PortalSwitcher from './components/PortalSwitcher';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import POS from './pages/POS';
import Inventory from './pages/Inventory';
import Customers from './pages/Customers';
import Settings from './pages/Settings';
import Shop from './pages/customer/Shop';
import Profile from './pages/customer/Profile';
import Checkout from './pages/customer/Checkout';

function App() {
  return (
    <AppDataProvider>
      <Router>
        <PortalSwitcher />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          
          {/* Customer Portal Routes */}
          <Route element={<CustomerLayout />}>
            <Route path="/shop" element={<Shop />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/checkout" element={<Checkout />} />
          </Route>

          {/* Admin / Staff Portal Routes */}
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/pos" element={<POS />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </AppDataProvider>
  );
}

export default App;
