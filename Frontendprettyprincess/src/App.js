import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import products from './data/products';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetails from './pages/ProductDetails';
import ShoppingCart from './pages/ShoppingCart';
import UserAccount from './pages/UserAccount';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import SearchPage from './pages/SearchPage';
import OrderHistory from './pages/OrderHistory';
import Payment from './pages/Payment';
import UserDashboard from './pages/UserDashboard';
import OpenShop from './pages/OpenShop';
import NotFound from './pages/NotFound';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Read a saved list from the browser
const load = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (error) {
    return [];
  }
};

const App = () => {
  const [cart, setCart] = useState(() => load('cart'));
  const [orders, setOrders] = useState(() => load('orders'));

  // Save the cart and the orders each time they change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [cart, orders]);

  const addToCart = (id) => setCart([...cart, id]);
  const removeFromCart = (index) => setCart(cart.filter((id, i) => i !== index));

  const placeOrder = () => {
    const items = cart.map((id) => products.find((p) => p.id === id));
    const order = {
      date: new Date().toLocaleDateString('en-CA'),
      products: items.map((p) => p.name).join(', '),
      total: items.reduce((sum, p) => sum + p.price, 0),
    };
    setOrders([order, ...orders]);
    setCart([]);
  };

  return (
      <div className="app">
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog addToCart={addToCart} />} />
          <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
          <Route path="/cart" element={<ShoppingCart cart={cart} removeFromCart={removeFromCart} />} />
          <Route path="/account" element={<UserAccount />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/order-history" element={<OrderHistory orders={orders} />} />
          <Route path="/payment" element={<Payment cart={cart} placeOrder={placeOrder} />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/open-shop" element={<OpenShop />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
  );
}

export default App;
